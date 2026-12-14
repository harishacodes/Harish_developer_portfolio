import { useRef } from 'react'

/**
 * Interactive 3D perspective card wrapper with pointer-tracked tilt and glare sheen.
 * Automatically skips tilt on touch devices or when reduced motion is preferred.
 */
export default function Tilt3D({
  as: Tag = 'div',
  className = '',
  maxTilt = 7,
  scale = 1.015,
  children,
  ...rest
}) {
  const ref = useRef(null)
  const rafRef = useRef(0)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    if (e.pointerType && e.pointerType !== 'mouse') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const clientX = e.clientX
    const clientY = e.clientY
    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    rafRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const px = (clientX - rect.left) / rect.width
      const py = (clientY - rect.top) / rect.height
      const rx = (0.5 - py) * (maxTilt * 2)
      const ry = (px - 0.5) * (maxTilt * 2)
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
      el.style.setProperty('--scale', String(scale))
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      el.classList.add('is-tilting')
    })
  }

  const handleLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--scale', '1')
    el.classList.remove('is-tilting')
  }

  return (
    <Tag
      ref={ref}
      className={`tilt-3d ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </Tag>
  )
}
