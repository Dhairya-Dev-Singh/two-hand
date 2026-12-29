export const LOWEST = [-100, -25, -90, -115, -170]
export const HIGHEST = [100, 100, 90, 115, 170]
export const UPPER_ARM = 160, FOREARM = 299.6, SHOULDER_HEIGHT = 210, SHOULDER_GAP = 300
const CUP_POINT = [-15, 0, -44.3], PINCH_POINT = [-14, 28.5, -60]

const rad = d => d * Math.PI / 180
const multiply = (a, b) => a.map(r => [0, 1, 2].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]))
const turn = (a, v) => a.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2])
const add = (a, b) => a.map((v, i) => v + b[i])

function around(axis, degrees) {
  const c = Math.cos(rad(degrees)), s = Math.sin(rad(degrees))
  if (axis == 'x') return [[1, 0, 0], [0, c, -s], [0, s, c]]
  if (axis == 'y') return [[c, 0, s], [0, 1, 0], [-s, 0, c]]
  return [[c, -s, 0], [s, c, 0], [0, 0, 1]]
}

export function where(q) {
  const upper = multiply(multiply(around('z', q[0]), around('y', -q[1])), around('x', q[2]))
  const elbow = turn(upper, [UPPER_ARM, 0, 0])
  const fore = multiply(upper, around('y', -q[3]))
  const hand = multiply(fore, around('x', -q[4]))
  return { upper, elbow, fore, hand, zero: add(elbow, turn(hand, [FOREARM, 0, 0])) }
}

const HAND_BOX = []
for (const [x, ys, zs] of [[-220, [-36, 36], [-9, 28]], [-150, [-36, 36], [-9, 28]], [-97, [-30, 30], [-11, 19]], [-60, [-42, 42], [-12, 17]], [8, [-38, 38], [-8, 8]]])
  for (const y of ys) for (const z of zs) HAND_BOX.push([x, y, z])
const ELBOW_BOX = [[-11, -27, -11], [-11, -27, 11], [-11, 24, -11], [-11, 24, 11], [64, -11, -16], [64, -11, 16], [64, 39, -16], [64, 39, 16]]

export function fingerPoints(f) {
  const lines = [28.5, 9.5, -9.5, -28.5].map((y, k) => {
    const points = [[0, y, 0]], lengths = k == 3 ? [31, 21, 22] : k == 1 ? [42, 28, 26] : [38, 25, 26]
    let a = 0, x = 0, z = 0
    for (const l of lengths) { a += rad(f[k + 2] * 0.9); x += l * Math.cos(a); z -= l * Math.sin(a); points.push([x, y, z]) }
    return points
  })
  const s = rad(f[1] * 0.9), thumb = [[-62, 28, -10]]
  let along = 0, forward = 0, a = 0
  for (const l of [36, 28]) { a += rad(f[0] * 0.9); along += l * Math.cos(a); forward += l * Math.sin(a); thumb.push([-62 + forward, 28 + along * Math.cos(s), -10 - along * Math.sin(s)]) }
  return [...lines, thumb]
}

export function tooClose(q, fingers) {
  const w = where(q)
  const points = HAND_BOX.map(p => add(w.zero, turn(w.hand, p))).concat(ELBOW_BOX.map(p => add(w.elbow, turn(w.fore, p))))
  let bad = 0
  for (const [x, y, z] of points) {
    bad += Math.max(0, 6 - SHOULDER_HEIGHT - z)
    bad += Math.max(0, y - 145)
    if (y > 95 && Math.abs(x) < 36 && z < -85) bad += 36 - Math.abs(x)
    if (z < -40) bad += Math.max(0, 50 - Math.hypot(x, y))
  }
  for (const f of fingerPoints(fingers)) for (const p of f) bad += Math.max(0, 7 - SHOULDER_HEIGHT - w.zero[2] - turn(w.hand, p)[2])
  return bad
}

function errors(q, target, grip, last, fingers) {
  const w = where(q)
  const p = add(w.zero, turn(w.hand, grip == 'cup' ? CUP_POINT : PINCH_POINT))
  const e = [p[0] - target[0], p[1] - target[1], p[2] - target[2] + SHOULDER_HEIGHT]
  if (grip == 'cup') e.push(60 * w.hand[0][1], 60 * w.hand[1][1])
  else e.push(100 * Math.max(0, 0.45 + w.hand[2][0]))
  e.push(tooClose(q, fingers))
  for (let i = 0; i < 5; i++) e.push(0.02 * (q[i] - last[i]))
  return e
}

function solve5(a, b) {
  for (let i = 0; i < 5; i++) {
    let best = i
    for (let r = i + 1; r < 5; r++) if (Math.abs(a[r][i]) > Math.abs(a[best][i])) best = r
    ;[a[i], a[best]] = [a[best], a[i]]
    ;[b[i], b[best]] = [b[best], b[i]]
    for (let r = i + 1; r < 5; r++) {
      const f = a[r][i] / a[i][i]
      for (let c = i; c < 5; c++) a[r][c] -= f * a[i][c]
      b[r] -= f * b[i]
    }
  }
  for (let i = 4; i >= 0; i--) {
    for (let c = i + 1; c < 5; c++) b[i] -= a[i][c] * b[c]
    b[i] /= a[i][i]
  }
  return b
}

const size = e => e.reduce((s, v) => s + v * v, 0)

export function anglesFor(target, grip, start, fingers) {
  let q = start.slice(), e = errors(q, target, grip, start, fingers), damp = 1
  for (let n = 0; n < 60; n++) {
    const change = []
    for (let i = 0; i < 5; i++) {
      const p = q.slice()
      p[i] += 0.05
      change.push(errors(p, target, grip, start, fingers).map((v, k) => (v - e[k]) / 0.05))
    }
    const a = change.map((x, i) => change.map((y, j) => x.reduce((s, v, k) => s + v * y[k], 0) + (i == j ? damp : 0)))
    const b = change.map(x => -x.reduce((s, v, k) => s + v * e[k], 0))
    const move = solve5(a, b)
    const next = q.map((v, i) => Math.min(HIGHEST[i], Math.max(LOWEST[i], v + Math.min(8, Math.max(-8, move[i])))))
    const after = errors(next, target, grip, start, fingers)
    if (size(after) < size(e)) { q = next; e = after; damp = Math.max(0.01, damp / 3) }
    else { damp *= 4; if (damp > 1e6) break }
  }
  return { q, miss: Math.hypot(e[0], e[1], e[2]), close: tooClose(q, fingers) }
}

export function drawArms(canvas, now) {
  const g = canvas.getContext('2d')
  g.clearRect(0, 0, canvas.width, canvas.height)
  g.font = '14px sans-serif'
  g.fillStyle = 'black'
  g.fillText('from behind', 10, 20)
  g.fillText('from the top', 390, 20)
  const front = p => [190 + (150 - p[1]) * 0.27, 320 - (p[2] + SHOULDER_HEIGHT) * 0.27]
  const top = p => [570 + (150 - p[1]) * 0.27, 300 - p[0] * 0.27]
  const line = (points, view, width) => {
    g.lineWidth = width
    g.beginPath()
    points.map(view).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y))
    g.stroke()
  }
  g.strokeStyle = 'gray'
  line([[0, -250, -SHOULDER_HEIGHT], [0, 550, -SHOULDER_HEIGHT]], front, 2)
  for (const view of [front, top]) line([[0, 0, -60], [0, 300, -60]], view, 6)
  for (const side of [0, 1]) {
    const q = now.slice(side * 5, side * 5 + 5), f = now.slice(10 + side * 6, 16 + side * 6), w = where(q)
    const flip = p => side ? [p[0], SHOULDER_GAP - p[1], p[2]] : p
    const inHand = p => flip(add(w.zero, turn(w.hand, p)))
    g.strokeStyle = 'black'
    for (const view of [front, top]) {
      line([flip([0, 0, 0]), flip(w.elbow), inHand([-85, 0, 0])], view, 5)
      line([inHand([-85, 0, 0]), inHand([-80, -36, 0]), inHand([0, -30, 0]), inHand([0, 30, 0]), inHand([-80, 36, 0]), inHand([-85, 0, 0])], view, 2)
      for (const points of fingerPoints(f)) line(points.map(inHand), view, 3)
    }
  }
  g.fillText('left', 138, 350); g.fillText('right', 216, 350)
  g.fillText('left', 518, 350); g.fillText('right', 596, 350)
}
