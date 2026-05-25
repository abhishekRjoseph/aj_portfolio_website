import React, { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const trailRef = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const mouse = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const trail = trailRef.current

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      if (cursor) cursor.style.transform = `translate(${e.clientX - 8}px, ${e.clientY - 8}px)`
    }

    const onMouseDown = () => cursor?.classList.add('scale-150', 'bg-emerald-400/30')
    const onMouseUp = () => cursor?.classList.remove('scale-150', 'bg-emerald-400/30')

    const onHoverIn = (e) => {
      if (e.target.closest('a, button, input, textarea, [data-hoverable]')) {
        cursor?.classList.add('scale-[3]', 'bg-emerald-400/10', 'border-emerald-400/60')
      }
    }
    const onHoverOut = () => {
      cursor?.classList.remove('scale-[3]', 'bg-emerald-400/10', 'border-emerald-400/60')
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseover', onHoverIn)
    document.addEventListener('mouseout', onHoverOut)

    const animate = () => {
      pos.current.x += (mouse.current.x - pos.current.x) * 0.12
      pos.current.y += (mouse.current.y - pos.current.y) * 0.12
      if (trail) trail.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`
      rafId.current = requestAnimationFrame(animate)
    }
    rafId.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseover', onHoverIn)
      document.removeEventListener('mouseout', onHoverOut)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] border border-emerald-400 transition-all duration-[20ms] ease-linear"
        style={{ transform: 'translate(0, 0)', mixBlendMode: 'difference' }}
      />
      <div
        ref={trailRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9998] bg-emerald-400/40"
        style={{ transform: 'translate(0, 0)' }}
      />
    </>
  )
}