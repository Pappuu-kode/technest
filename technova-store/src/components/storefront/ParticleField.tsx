'use client'

import { useEffect, useRef } from 'react'

/**
 * Canvas background: drifting glow particles + two dotted "terrain" waves
 * rising from the bottom corners, like the reference image.
 */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf: number
    let w = 0
    let h = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // floating ambient particles
    const P = 70
    const parts = Array.from({ length: P }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.7,
      s: 0.02 + Math.random() * 0.06, // drift speed
      p: Math.random() * Math.PI * 2, // phase
      a: 0.15 + Math.random() * 0.5,
    }))

    let t = 0
    const draw = () => {
      t += 0.005
      ctx.clearRect(0, 0, w, h)

      // ---- dotted terrain waves (bottom corners) ----
      const wave = (side: 'l' | 'r') => {
        const cols = 46
        const rows = 16
        const spanX = w * 0.46
        const x0 = side === 'l' ? -w * 0.04 : w - spanX + w * 0.04
        for (let i = 0; i < cols; i++) {
          for (let j = 0; j < rows; j++) {
            const u = i / cols
            const v = j / rows
            const x = x0 + u * spanX
            const ridge =
              Math.sin(u * 6 + t * 2 + (side === 'l' ? 0 : 2.4)) * 26 * (1 - v) +
              Math.sin(u * 13 - t * 3) * 10 * (1 - v)
            const y = h - 10 - v * 130 - ridge
            const edgeFade = side === 'l' ? 1 - u : u
            const alpha = Math.max(0, (1 - v) * edgeFade * 0.75 - 0.05)
            if (alpha <= 0.01) continue
            const bright = 0.35 + 0.65 * Math.max(0, Math.sin(u * 6 + t * 2 + v * 2))
            ctx.fillStyle = `rgba(${40 + 60 * bright}, ${110 + 70 * bright}, 255, ${alpha})`
            ctx.beginPath()
            ctx.arc(x, y, 1.1 + bright * 0.7, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
      wave('l')
      wave('r')

      // ---- ambient particles ----
      for (const pt of parts) {
        const x = ((pt.x + Math.sin(t * pt.s * 40 + pt.p) * 0.01) % 1) * w
        const y = ((pt.y + ((t * pt.s) % 1) * 0.15 + Math.cos(t + pt.p) * 0.008) % 1) * h
        const tw = 0.5 + 0.5 * Math.sin(t * 3 + pt.p * 5)
        ctx.fillStyle = `rgba(90, 160, 255, ${pt.a * tw})`
        ctx.shadowColor = 'rgba(77,163,255,0.8)'
        ctx.shadowBlur = 6
        ctx.beginPath()
        ctx.arc(x, y, pt.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />
}
