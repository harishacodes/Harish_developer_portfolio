import { memo, useEffect, useRef, useState } from 'react'

const WORDS = ['React.js Developer.', 'Python Developer.', 'UI/UX Enthusiast.', 'Full Stack Builder.', 'Open to Opportunities.']
const MAX_DIST_SQ = 120 * 120

// Golden-ratio icosahedron vertices & edges for 3D wireframe projection
const PHI = (1 + Math.sqrt(5)) / 2
const RAW_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return [x / len, y / len, z / len]
})

const ICO_EDGES = []
for (let i = 0; i < RAW_VERTS.length; i++) {
  for (let j = i + 1; j < RAW_VERTS.length; j++) {
    const d = Math.hypot(
      RAW_VERTS[i][0] - RAW_VERTS[j][0],
      RAW_VERTS[i][1] - RAW_VERTS[j][1],
      RAW_VERTS[i][2] - RAW_VERTS[j][2]
    )
    if (d < 1.15) ICO_EDGES.push([i, j])
  }
}

const Typewriter = memo(function Typewriter() {
  const [typed, setTyped] = useState('')

  useEffect(() => {
    let wi = 0, ci = 0, del = false, timer = 0, cancelled = false
    const type = () => {
      if (cancelled) return
      const w = WORDS[wi]
      if (!del) {
        ci++
        setTyped(w.slice(0, ci))
        if (ci === w.length) {
          del = true
          timer = setTimeout(type, 1800)
          return
        }
      } else {
        ci--
        setTyped(w.slice(0, ci))
        if (ci === 0) {
          del = false
          wi = (wi + 1) % WORDS.length
        }
      }
      timer = setTimeout(type, del ? 55 : 90)
    }

    const startTyping = () => {
      if (!cancelled) timer = setTimeout(type, 350)
    }

    const idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(startTyping, { timeout: 500 })
      : setTimeout(startTyping, 220)

    return () => {
      cancelled = true
      if (typeof window.cancelIdleCallback === 'function' && typeof idleId === 'number') {
        window.cancelIdleCallback(idleId)
      } else {
        clearTimeout(idleId)
      }
      if (timer) clearTimeout(timer)
    }
  }, [])

  return <span className="typewriter">{typed}</span>
})

export default function Hero({ theme = 'dark' }) {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  // Deferred, viewport-aware 3D wireframe polyhedron + 3D depth particle field
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const c = canvasRef.current
    const section = sectionRef.current
    if (!c || !section) return
    const ctx = c.getContext('2d')
    if (!ctx) return

    let W = 0, H = 0, pts = [], raf = 0, visible = true, cancelled = false, lastDraw = 0
    let angleX = 0.35, angleY = 0.2, targetMouseX = 0, targetMouseY = 0, mouseX = 0, mouseY = 0

    const initParticles = () => {
      const w = section.clientWidth || window.innerWidth
      const h = section.clientHeight || window.innerHeight
      W = c.width = w
      H = c.height = h
      const count = w < 768 ? 16 : 36
      pts = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * w * 1.15,
        y: (Math.random() - 0.5) * h * 1.15,
        z: Math.random() * 420 + 80,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        vz: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.5,
      }))
    }

    const project3D = (x, y, z, fov = 500) => {
      const scale = fov / (fov + z)
      return {
        sx: W / 2 + x * scale,
        sy: H / 2 + y * scale,
        scale,
      }
    }

    const draw = (now = 0) => {
      if (cancelled || !visible || document.hidden) {
        raf = 0
        return
      }
      if (now - lastDraw < 30) {
        raf = requestAnimationFrame(draw)
        return
      }
      lastDraw = now
      ctx.clearRect(0, 0, W, H)

      const isLight = themeRef.current === 'light'
      const primaryRgb = isLight ? '0,107,122' : '0,240,255'
      const accentRgb = isLight ? '194,24,91' : '255,45,120'

      mouseX += (targetMouseX - mouseX) * 0.06
      mouseY += (targetMouseY - mouseY) * 0.06
      angleX += 0.0045
      angleY += 0.0065

      // 1. 3D depth particles + connecting mesh
      const projected = []
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz
        if (Math.abs(p.x) > W * 0.6) p.vx *= -1
        if (Math.abs(p.y) > H * 0.6) p.vy *= -1
        if (p.z < 60 || p.z > 520) p.vz *= -1

        const px = p.x - mouseX * (220 / p.z) * 18
        const py = p.y - mouseY * (220 / p.z) * 18
        const proj = project3D(px, py, p.z)
        projected.push({ ...proj, r: p.r * proj.scale })

        const alpha = Math.min(0.75, Math.max(0.15, (1 - p.z / 540) * (isLight ? 0.55 : 0.72)))
        ctx.beginPath()
        ctx.arc(proj.sx, proj.sy, Math.max(0.6, proj.r), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${primaryRgb},${alpha.toFixed(3)})`
        ctx.fill()
      }

      ctx.lineWidth = 0.65
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx
          const dy = projected[i].sy - projected[j].sy
          const dSq = dx * dx + dy * dy
          if (dSq < MAX_DIST_SQ) {
            const lineAlpha = (isLight ? 0.14 : 0.16) * (1 - dSq / MAX_DIST_SQ)
            ctx.beginPath()
            ctx.moveTo(projected[i].sx, projected[i].sy)
            ctx.lineTo(projected[j].sx, projected[j].sy)
            ctx.strokeStyle = `rgba(${primaryRgb},${lineAlpha.toFixed(3)})`
            ctx.stroke()
          }
        }
      }

      // 2. 3D Rotating Icosahedron Wireframe
      const isDesktop = W >= 900
      const icoRadius = isDesktop ? Math.min(W, H) * 0.24 : Math.min(W, H) * 0.28
      const centerX = isDesktop ? W * 0.76 : W * 0.52
      const centerY = isDesktop ? H * 0.48 : H * 0.42
      const rx = angleX + mouseY * 0.45
      const ry = angleY + mouseX * 0.45
      const cosX = Math.cos(rx), sinX = Math.sin(rx)
      const cosY = Math.cos(ry), sinY = Math.sin(ry)

      const icoProjected = RAW_VERTS.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY
        const z1 = vx * sinY + vz * cosY
        const y2 = vy * cosX - z1 * sinX
        const z2 = vy * sinX + z1 * cosX
        const depthScale = 3.2 / (3.2 + z2)
        return {
          x: centerX + x1 * icoRadius * depthScale,
          y: centerY + y2 * icoRadius * depthScale,
          z: z2,
        }
      })

      ctx.lineWidth = isDesktop ? 1.15 : 0.9
      for (let i = 0; i < ICO_EDGES.length; i++) {
        const [a, b] = ICO_EDGES[i]
        const va = icoProjected[a]
        const vb = icoProjected[b]
        const depth = (va.z + vb.z) * 0.5
        const alpha = (isDesktop ? (isLight ? 0.24 : 0.30) : (isLight ? 0.10 : 0.13)) * (0.65 + (1 - depth) * 0.35)
        const useAccent = i % 5 === 0
        ctx.beginPath()
        ctx.moveTo(va.x, va.y)
        ctx.lineTo(vb.x, vb.y)
        ctx.strokeStyle = `rgba(${useAccent ? accentRgb : primaryRgb},${Math.max(0.05, alpha).toFixed(3)})`
        ctx.stroke()
      }

      for (let i = 0; i < icoProjected.length; i++) {
        const v = icoProjected[i]
        const dotAlpha = isDesktop ? (isLight ? 0.42 : 0.55) : (isLight ? 0.18 : 0.22)
        ctx.beginPath()
        ctx.arc(v.x, v.y, isDesktop ? 2.4 : 1.7, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${i % 3 === 0 ? accentRgb : primaryRgb},${dotAlpha})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    const startLoop = () => {
      if (!raf && visible && !document.hidden && !cancelled) {
        raf = requestAnimationFrame(draw)
      }
    }

    const onPointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const rect = section.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }

    const onPointerLeave = () => {
      targetMouseX = 0
      targetMouseY = 0
    }

    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        W = c.width = section.clientWidth || window.innerWidth
        H = c.height = section.clientHeight || window.innerHeight
      })
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) startLoop()
      },
      { threshold: 0 }
    )

    const onVisibility = () => {
      if (!document.hidden && visible) startLoop()
    }

    const scheduleStart = () => {
      if (cancelled) return
      initParticles()
      obs.observe(section)
      section.addEventListener('pointermove', onPointerMove, { passive: true })
      section.addEventListener('pointerleave', onPointerLeave, { passive: true })
      window.addEventListener('resize', onResize, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      startLoop()
    }

    const idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(scheduleStart, { timeout: 1400 })
      : setTimeout(scheduleStart, 900)

    return () => {
      cancelled = true
      if (typeof window.cancelIdleCallback === 'function' && typeof idleId === 'number') {
        window.cancelIdleCallback(idleId)
      } else {
        clearTimeout(idleId)
      }
      if (raf) cancelAnimationFrame(raf)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      obs.disconnect()
      section.removeEventListener('pointermove', onPointerMove)
      section.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef} aria-label="Introduction">
      <div className="hero-orb hero-orb-1" aria-hidden="true" />
      <div className="hero-orb hero-orb-2" aria-hidden="true" />
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      <div className="code-float" aria-hidden="true" style={{ top: '20%', right: '7%', width: '275px', height: '92px' }}>
        const harish = new Developer();<br />harish.cgpa = 8.2;<br />harish.stack = [&apos;React&apos;,&apos;Python&apos;,&apos;Node&apos;];<br />harish.ship();
      </div>
      <div className="code-float cf2" aria-hidden="true" style={{ bottom: '25%', right: '14%', width: '240px', height: '70px' }}>
        @app.route(&apos;/hire&apos;)<br />def hire_harish():<br />&nbsp;&nbsp;return {'{'}&apos;available&apos;: True{'}'}
      </div>
      <div className="code-float cf3" aria-hidden="true" style={{ top: '34%', right: '42%', width: '230px', height: '24px', fontSize: '11px' }}>
        &lt;Harish skills={'{'}[&apos;React&apos;,&apos;Flask&apos;]{'}'}  /&gt;
      </div>

      <span className="hero-badge"><span aria-hidden="true">🎓</span> Aspiring Full Stack Developer · Turning Ideas Into Code</span>
      <h1 className="hero-name">HARISH <span>A</span></h1>
      <p className="hero-sub">
        Full Stack Software Developer &nbsp;/&nbsp;
        <span className="hero-typed-wrap">
          <Typewriter />
          <span className="cursor-blink" aria-hidden="true">|</span>
        </span>
      </p>
      <p className="hero-detail">
        <span aria-hidden="true">📍</span> <span>Tiruvannamalai, India</span> &nbsp;·&nbsp;
        <span aria-hidden="true">✉</span> <a href="mailto:harishcodes07@gmail.com" className="hero-contact-link">harishcodes07@gmail.com</a> &nbsp;·&nbsp;
        <span aria-hidden="true">📱</span> <a href="tel:+916380240413" className="hero-contact-link">+91-6380240413</a>
      </p>
      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a href="/HARISH_A_RESUME.pdf" download="HARISH_A_RESUME.pdf" className="btn btn-primary">Download Resume</a>
        <a href="#contact" className="btn btn-outline">Hire Me</a>
        <a href="https://github.com/harishacodes" target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/harishcodes07/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">LinkedIn ↗</a>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll Down</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
