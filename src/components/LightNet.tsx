import { useEffect, useRef } from 'react'
import { NET_EVENT, type Signal } from '../lib/signal'

const REACH = 150
const MINT = '134,232,187'
const RED = '255,120,90'

type Node = { x: number; y: number; vx: number; vy: number; r: number; flash: number; color: string }
type Pulse = { a: number; b: number; t: number; hops: number; color: string; from?: { x: number; y: number }; breaks: boolean }
type Glow = { a: number; b: number; v: number; color: string }

/** Starts the drawing and returns what stops it. It only runs while it is on screen. */
function run(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return () => {}
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const mouse = { x: -999, y: -999 }
  let width = 0
  let height = 0
  let nodes: Node[] = []
  let pulses: Pulse[] = []
  let glows: Glow[] = []
  let frame = 0
  let last = 0
  let nextPulse = 0
  let visible = false

  const gap = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y)

  function neighbours(i: number, except = -1) {
    const found: number[] = []
    nodes.forEach((n, j) => {
      if (j !== i && j !== except && gap(nodes[i], n) < REACH) found.push(j)
    })
    return found
  }

  function resize() {
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas.width = Math.round(box.width * dpr)
    canvas.height = Math.round(box.height * dpr)
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    const count = Math.min(130, Math.round((box.width * box.height) / 8500))
    if (box.width !== width || nodes.length === 0) {
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * box.width,
        y: Math.random() * box.height,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        r: 0.8 + Math.random() * 1.3,
        flash: 0,
        color: MINT,
      }))
      pulses = []
      glows = []
    } else for (const n of nodes) n.y *= box.height / height
    width = box.width
    height = box.height
    if (still) draw()
  }

  function send(i: number, hops: number, color: string, breaks: boolean, from?: { x: number; y: number }, except = -1) {
    let options = neighbours(i, except)
    // A signal from the demo runs away from it; the others wander.
    if (from) options = options.sort((p, q) => gap(nodes[q], from) - gap(nodes[p], from)).slice(0, 2)
    if (options.length) pulses.push({ a: i, b: options[Math.floor(Math.random() * options.length)], t: 0, hops, color, breaks, from })
  }

  function move(dt: number) {
    for (const n of nodes) {
      n.x += n.vx * dt
      n.y += n.vy * dt
      if ((n.x < 0 && n.vx < 0) || (n.x > width && n.vx > 0)) n.vx *= -1
      if ((n.y < 0 && n.vy < 0) || (n.y > height && n.vy > 0)) n.vy *= -1
      n.flash = Math.max(0, n.flash - dt * 1.4)
    }
    for (const g of glows) g.v -= dt * 0.9
    glows = glows.filter((g) => g.v > 0)

    const running = pulses
    pulses = []
    for (const p of running) {
      p.t += (dt * (p.from ? 420 : 190)) / Math.max(20, gap(nodes[p.a], nodes[p.b]))
      if (p.t < 1) {
        pulses.push(p)
        continue
      }
      const end = nodes[p.b]
      end.flash = p.breaks && p.hops === 0 ? 2 : 1
      end.color = p.color
      glows.push({ a: p.a, b: p.b, v: 1, color: p.color })
      if (p.hops > 0) send(p.b, p.hops - 1, p.color, p.breaks, p.from, p.a)
    }

    nextPulse -= dt
    if (nextPulse < 0 && pulses.length < 40) {
      nextPulse = 0.25 + Math.random() * 0.5
      send(Math.floor(Math.random() * nodes.length), 5, MINT, false)
    }
  }

  function line(a: Node, b: Node, alpha: number, color: string, size: number) {
    ctx!.strokeStyle = `rgba(${color},${alpha})`
    ctx!.lineWidth = size
    ctx!.beginPath()
    ctx!.moveTo(a.x, a.y)
    ctx!.lineTo(b.x, b.y)
    ctx!.stroke()
  }

  function dot(x: number, y: number, r: number, alpha: number, color: string) {
    ctx!.fillStyle = `rgba(${color},${alpha})`
    ctx!.beginPath()
    ctx!.arc(x, y, r, 0, Math.PI * 2)
    ctx!.fill()
  }

  function draw() {
    ctx!.clearRect(0, 0, width, height)
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]
      const lit = Math.max(0, 1 - gap(a, mouse) / 220)
      for (let j = i + 1; j < nodes.length; j++) {
        const far = gap(a, nodes[j])
        if (far < REACH) line(a, nodes[j], (1 - far / REACH) * (0.26 + lit * 0.6), MINT, 1)
      }
      if (lit > 0) line(a, { ...a, ...mouse }, lit * 0.35, MINT, 1)
      dot(a.x, a.y, a.r + lit, 0.55 + lit * 0.45, MINT)
      if (a.flash > 0) {
        dot(a.x, a.y, 3, Math.min(1, a.flash), a.color)
        dot(a.x, a.y, 5 + 9 * a.flash, Math.min(1, a.flash) * 0.2, a.color)
      }
    }
    for (const g of glows) line(nodes[g.a], nodes[g.b], g.v * 0.8, g.color, 1.5)
    for (const p of pulses) {
      const a = nodes[p.a]
      const b = nodes[p.b]
      const at = { ...a, x: a.x + (b.x - a.x) * p.t, y: a.y + (b.y - a.y) * p.t }
      line(a, at, 0.8, p.color, 1.5)
      dot(at.x, at.y, 2.2, 1, p.color)
      dot(at.x, at.y, 7, 0.25, p.color)
    }
  }

  function loop(now: number) {
    move(Math.min(0.05, (now - last) / 1000))
    last = now
    draw()
    frame = requestAnimationFrame(loop)
  }

  function toggle() {
    cancelAnimationFrame(frame)
    if (still || !visible || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }

  function onSignal(e: Event) {
    if (still || !visible) return
    const { ok, from } = (e as CustomEvent<Signal>).detail
    const box = canvas.getBoundingClientRect()
    const left = from.left - box.left
    const top = from.top - box.top
    const center = { x: left + from.width / 2, y: top + from.height / 2 }
    // The nodes closest to the edge of the box, from outside.
    const outside = (n: Node) => Math.hypot(Math.max(left - n.x, 0, n.x - left - from.width), Math.max(top - n.y, 0, n.y - top - from.height))
    const near = nodes.map((n, i) => [outside(n), i]).filter(([far]) => far > 0).sort((p, q) => p[0] - q[0]).slice(0, ok ? 14 : 18)
    for (const [, i] of near) {
      nodes[i].flash = 1.2
      nodes[i].color = ok ? MINT : RED
      send(i, ok ? 9 : 0, ok ? MINT : RED, !ok, center)
    }
  }

  function onMouse(e: PointerEvent) {
    if (e.pointerType !== 'mouse') return
    const box = canvas.getBoundingClientRect()
    mouse.x = e.clientX - box.left
    mouse.y = e.clientY - box.top
  }

  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas)
  const screen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    toggle()
  })
  screen.observe(canvas)
  document.addEventListener('visibilitychange', toggle)
  addEventListener(NET_EVENT, onSignal)
  if (!still) addEventListener('pointermove', onMouse, { passive: true })
  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect()
    screen.disconnect()
    document.removeEventListener('visibilitychange', toggle)
    removeEventListener(NET_EVENT, onSignal)
    removeEventListener('pointermove', onMouse)
  }
}

/** A net of lights behind a section. Its parent must be `relative`. */
export default function LightNet() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => run(ref.current!), [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
