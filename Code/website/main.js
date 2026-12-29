import { anglesFor, tooClose, drawArms, LOWEST, HIGHEST } from './arm.js'
import { TASKS, REST } from './tasks.js'
import * as robot from './robot.js'

const $ = id => document.getElementById(id)
const say = t => $('message').textContent = t
const OPEN = [0, 0, 0, 0, 0, 0]

let now = [...REST, ...REST, ...OPEN, ...OPEN]
let goal = now.slice()
let motors = false, waiting = [], task = null, recording = null, saved = [], finder = null, lastPicture = -1
const smooth = { right: null, left: null }

function robotSays(line) {
  if (line.startsWith('ok on ')) {
    const real = line.slice(6).split(' ').map(Number)
    stopAll()
    now = [...real, ...OPEN, ...OPEN]
    goal = now.slice()
    motors = true
    $('robot').textContent = 'motors on'
  }
  else if (line == 'ok off') { motors = false; $('robot').textContent = 'connected, motors off' }
  else if (line == 'ready') { motors = false; $('robot').textContent = 'connected, motors off' }
  else if (line == 'cable removed') { motors = false; $('robot').textContent = 'not connected' }
  else say('robot: ' + line)
}

$('connect').onclick = async () => {
  try { await robot.connect(robotSays); $('robot').textContent = 'connected, motors off' }
  catch (e) { say(e.message) }
}
$('on').onclick = () => robot.connected() ? robot.send('ON') : say('connect the robot first')
$('off').onclick = () => { stopAll(); motors = false; robot.send('OFF') }
$('hold').onclick = () => { stopAll(); say('stopped') }

function stopAll() {
  waiting = []
  task = null
  $('follow').checked = false
  goal = now.slice()
}

const arm = (p, side) => p.slice(side * 5, side * 5 + 5)
const fingers = (p, side) => p.slice(10 + side * 6, 16 + side * 6)

function wayIsFree(a, fa, b, fb) {
  const mix = (x, y, t) => x.map((v, i) => v + (y[i] - v) * t)
  for (let i = 0; i <= 25; i++) if (tooClose(mix(a, b, i / 25), mix(fa, fb, i / 25)) > 2) return false
  return true
}

export function findWay(a, fa, b, fb) {
  if (wayIsFree(a, fa, b, fb)) return a
  for (let n = 0; n < 3000; n++) {
    const wide = 20 + n / 20
    const p = a.map((v, i) => Math.min(HIGHEST[i], Math.max(LOWEST[i], v + (b[i] - v) * Math.random() + (Math.random() - 0.5) * wide)))
    if (wayIsFree(a, fa, p, fa) && wayIsFree(p, fa, b, fb)) return p
  }
  return null
}

function start(name, steps) {
  $('follow').checked = false
  const first = steps[0]
  const way = [0, 1].map(side => findWay(arm(now, side), fingers(now, side), arm(first, side), fingers(first, side)))
  if (!way[0] || !way[1]) { stopAll(); return say('no free way to the start of this task') }
  waiting = [[...way[0], ...way[1], ...now.slice(10)], ...steps]
  task = name
  say('doing: ' + name)
}

for (const name in TASKS) {
  const b = document.createElement('button')
  b.textContent = name
  b.onclick = () => start(name, TASKS[name])
  $('tasks').append(b, ' ')
}

$('record').onclick = () => {
  if (recording) { saved = recording; recording = null; $('record').textContent = 'Record'; $('recorded').textContent = (saved.length / 10).toFixed(1) + ' seconds recorded' }
  else { recording = []; $('record').textContent = 'Stop recording' }
}
$('play').onclick = () => saved.length ? start('recording', saved) : say('nothing recorded')

$('camera').onclick = async () => {
  try {
    say('loading, this takes some seconds')
    const { loadFinder } = await import('./hands.js')
    finder = await loadFinder('VIDEO')
    $('video').srcObject = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
    await $('video').play()
    say('')
    watch()
  } catch (e) { say('camera problem: ' + e.message) }
}
$('follow').onchange = () => { if ($('follow').checked) { waiting = []; task = null } else goal = now.slice() }

export function follow(hands) {
  for (const side of ['right', 'left']) {
    const h = hands[side], s = side == 'right' ? 0 : 5
    if (!h) { smooth[side] = null; for (let i = s; i < s + 5; i++) goal[i] = now[i]; continue }
    const between = (v, a, b, c, d) => c + (Math.min(b, Math.max(a, v)) - a) / (b - a) * (d - c)
    const across = between(h.middle.x, 0.05, 0.95, -60, 360)
    const low = $('grip').value == 'cup' ? 50 : 26
    const wanted = [between(h.distance, 0.35, 0.8, 310, 180), side == 'right' ? across : 300 - across, between(h.middle.y, 0.15, 0.85, 300, low), ...h.fingers]
    wanted[1] = Math.min(wanted[1], 110)
    const old = smooth[side]
    smooth[side] = old ? old.map((v, i) => v + 0.3 * (wanted[i] - v)) : wanted
    const a = anglesFor(smooth[side].slice(0, 3), $('grip').value, goal.slice(s, s + 5), smooth[side].slice(3))
    if (a.miss < 15 && a.close < 2) { for (let i = 0; i < 5; i++) goal[s + i] = a.q[i]; say('') }
    else say('the ' + side + ' arm cant reach there')
    const f = side == 'right' ? 10 : 16
    for (let i = 0; i < 6; i++) goal[f + i] = smooth[side][3 + i]
  }
}

async function watch() {
  const { drawHands, readHands } = await import('./hands.js')
  const v = $('video'), c = $('picture'), g = c.getContext('2d')
  if (v.currentTime != lastPicture) {
    lastPicture = v.currentTime
    const r = finder.detectForVideo(v, performance.now())
    g.drawImage(v, 0, 0, c.width, c.height)
    drawHands(g, r, c.width, c.height)
    const hands = readHands(r, v.videoHeight / v.videoWidth)
    $('seen').textContent = 'hands seen: ' + (Object.keys(hands).join(' and ') || 'none')
    if ($('follow').checked) follow(hands)
  }
  requestAnimationFrame(watch)
}

export function tick(seconds) {
  const armSpeed = task ? 25 : 60, fingerSpeed = task ? 100 : 200
  if (waiting.length) goal = waiting[0].slice()
  for (const [a, b] of [[0, 5], [5, 10]]) {
    let far = 0
    for (let i = a; i < b; i++) far = Math.max(far, Math.abs(goal[i] - now[i]))
    const part = far > armSpeed * seconds ? armSpeed * seconds / far : 1
    for (let i = a; i < b; i++) now[i] += (goal[i] - now[i]) * part
  }
  for (let i = 10; i < 22; i++) now[i] += Math.max(-fingerSpeed * seconds, Math.min(fingerSpeed * seconds, goal[i] - now[i]))
  if (waiting.length && now.every((v, i) => Math.abs(v - goal[i]) < 0.01)) {
    waiting.shift()
    if (!waiting.length) { say('finished: ' + task); task = null }
  }
  if (recording) recording.push(now.map(v => Math.round(v * 10) / 10))
  if (motors) robot.send('M ' + now.map(v => v.toFixed(1)).join(' '))
  drawArms($('arms'), now)
  const text = s => now.slice(s, s + 5).map(v => Math.round(v)).join(', ')
  $('angles').textContent = 'right arm: ' + text(0) + ' | left arm: ' + text(5)
  return now
}

let last = performance.now()
setInterval(() => {
  const t = performance.now()
  tick(Math.min(0.2, (t - last) / 1000))
  last = t
}, 100)
