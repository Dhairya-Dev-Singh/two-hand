import { FilesetResolver, HandLandmarker } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs'

const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'
const LINES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]]
const PALM = [[0, 5], [0, 17], [5, 17], [0, 9], [9, 17]]

export async function loadFinder(mode) {
  const files = await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm')
  return HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL }, runningMode: mode, numHands: 2 })
}

const minus = (a, b) => [a.x - b.x, a.y - b.y, a.z - b.z]
function bend(a, b, c) {
  const u = minus(b, a), v = minus(c, b)
  const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
  return Math.acos(Math.max(-1, Math.min(1, dot / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI
}
const percent = (v, open, closed) => Math.max(0, Math.min(100, (v - open) / (closed - open) * 100))

export function fingersOf(p) {
  const wide = Math.hypot(...minus(p[5], p[17]))
  const thumb = percent(bend(p[1], p[2], p[3]) + bend(p[2], p[3], p[4]), 25, 100)
  const swing = percent(Math.hypot(...minus(p[4], p[17])) / wide, 1.8, 0.7)
  const rest = [5, 9, 13, 17].map(k => percent(bend(p[0], p[k], p[k + 1]) + bend(p[k], p[k + 1], p[k + 2]) + bend(p[k + 1], p[k + 2], p[k + 3]), 35, 210))
  rest[3] = Math.min(rest[3], 94)
  return [thumb, swing, ...rest]
}

export function distanceOf(flat, world, shape) {
  let seen = 0, real = 0
  for (const [a, b] of PALM) {
    seen += Math.hypot(flat[a].x - flat[b].x, (flat[a].y - flat[b].y) * shape)
    real += Math.hypot(world[a].x - world[b].x, world[a].y - world[b].y)
  }
  return 0.9 * real / seen
}

export function readHands(result, shape) {
  const hands = {}
  result.landmarks.forEach((flat, i) => {
    const world = result.worldLandmarks[i]
    const middle = { x: (flat[0].x + flat[9].x) / 2, y: (flat[0].y + flat[9].y) / 2 }
    const name = result.handednesses[i][0].categoryName.toLowerCase()
    hands[name] = { middle, distance: distanceOf(flat, world, shape), fingers: fingersOf(world) }
  })
  return hands
}

export function drawHands(g, result, width, height) {
  g.strokeStyle = 'lime'
  g.fillStyle = 'red'
  g.lineWidth = 2
  for (const p of result.landmarks) {
    for (const [a, b] of LINES) {
      g.beginPath()
      g.moveTo(p[a].x * width, p[a].y * height)
      g.lineTo(p[b].x * width, p[b].y * height)
      g.stroke()
    }
    for (const q of p) g.fillRect(q.x * width - 3, q.y * height - 3, 6, 6)
  }
}
