import { memo, useEffect, useRef, useState } from 'react'

const WORDS = ['React.js Developer.', 'Python Developer.', 'UI/UX Enthusiast.', 'Full Stack Builder.', 'Open to Opportunities.']
const MAX_DIST_SQ = 115 * 115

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
      if (!cancelled) timer = setTimeout(type, 400)
    }

    const idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(startTyping, { timeout: 600 })
      : setTimeout(startTyping, 250)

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

export default function Hero() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)

  // Deferred, viewport-aware particle canvas
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const c = canvasRef.current
    const section = sectionRef.current
    if (!c || !section) return
    const ctx = c.getContext('2d')
    if (!ctx) return

    let W = 0, H = 0, pts = [], raf = 0, visible = true, cancelled = false, lastDraw = 0

    const initParticles = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      W = c.width = w
      H = c.height = h
      const count = w < 768 ? 20 : 48
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random(),
      }))
    }

    const draw = (now = 0) => {
      if (cancelled || !visible || document.hidden) {
        raf = 0
        return
      }
      if (now - lastDraw < 33) {
        raf = requestAnimationFrame(draw)
        return
      }
      lastDraw = now
      ctx.clearRect(0, 0, W, H)
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,240,255,${p.a * 0.5})`
        ctx.fill()
      }
      ctx.lineWidth = 0.5
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x
          const dy = pts[i].y - pts[j].y
          const dSq = dx * dx + dy * dy
          if (dSq < MAX_DIST_SQ) {
            ctx.beginPath()
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(pts[j].x, pts[j].y)
            ctx.strokeStyle = `rgba(0,240,255,${0.1 * (1 - dSq / MAX_DIST_SQ)})`
            ctx.stroke()
          }
        }
      }
      raf = requestAnimationFrame(draw)
    }

    const startLoop = () => {
      if (!raf && visible && !document.hidden && !cancelled) {
        raf = requestAnimationFrame(draw)
      }
    }

    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        const w = window.innerWidth
        const h = window.innerHeight
        W = c.width = w
        H = c.height = h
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
      window.addEventListener('resize', onResize, { passive: true })
      document.addEventListener('visibilitychange', onVisibility)
      startLoop()
    }

    const idleId = typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback(scheduleStart, { timeout: 600 })
      : setTimeout(scheduleStart, 250)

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
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef} aria-label="Introduction">
      <canvas ref={canvasRef} aria-hidden="true" style={{ position:'absolute', inset:0, zIndex:0, opacity:.40, pointerEvents:'none' }} />

      <div className="code-float" aria-hidden="true" style={{ top:'20%', right:'7%', width:'275px', height:'92px' }}>
        const harish = new Developer();<br/>harish.cgpa = 8.2;<br/>harish.stack = ['React','Python','Node'];<br/>harish.ship();
      </div>
      <div className="code-float cf2" aria-hidden="true" style={{ bottom:'27%', right:'14%', width:'240px', height:'70px' }}>
        @app.route('/hire')<br/>def hire_harish():<br/>&nbsp;&nbsp;return {'{'}'available': True{'}'}
      </div>
      <div className="code-float cf3" aria-hidden="true" style={{ top:'36%', right:'42%', width:'230px', height:'24px', fontSize:'11px', opacity:.30 }}>
        &lt;Harish skills={'{'}['React','Flask']{'}'}  /&gt;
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
        <span aria-hidden="true">✉</span> <a href="mailto:harishcodes07@gmail.com" style={{ color:'var(--cyan)', textDecoration:'none' }}>harishcodes07@gmail.com</a> &nbsp;·&nbsp;
        <span aria-hidden="true">📱</span> <a href="tel:+916380240413" style={{ color:'var(--cyan)', textDecoration:'none' }}>+91-6380240413</a>
      </p>
      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a href="/Harish_Resume.pdf" download="Harish_Resume.pdf" className="btn btn-primary">Download Resume</a>
        <a href="#contact" className="btn btn-outline">Hire Me</a>
        <a href="https://github.com/harishacodes" target="_blank" rel="noopener noreferrer" className="btn btn-outline">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/harish-a-496753305/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">LinkedIn ↗</a>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span>Scroll Down</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
