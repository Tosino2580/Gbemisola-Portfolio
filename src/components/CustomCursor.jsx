import { useEffect, useRef } from 'react'

const CustomCursor = () => {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Only enable custom cursor if NOT a touch device
    if (window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const mouse = { x: -100, y: -100 }
    const dot = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }

    let isHovering = false
    let isHidden = true

    const handleMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY

      if (isHidden) {
        isHidden = false
        if (dotRef.current) dotRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
      }
    }

    const handleMouseLeave = () => {
      isHidden = true
      if (dotRef.current) dotRef.current.style.opacity = '0'
      if (ringRef.current) ringRef.current.style.opacity = '0'
    }

    const handleMouseOver = (e) => {
      // Dynamic hover detection on interactive elements using event delegation
      const target = e.target.closest('a, button, [role="button"], [data-cursor], .masonry-item, input, textarea')
      isHovering = !!target
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseover', handleMouseOver)

    let animationId

    const tick = () => {
      // 1. Interpolation for dot position (tight tracking)
      dot.x += (mouse.x - dot.x) * 0.35
      dot.y += (mouse.y - dot.y) * 0.35

      // 2. Interpolation for follower ring (lag spring effect)
      ring.x += (mouse.x - ring.x) * 0.15
      ring.y += (mouse.y - ring.y) * 0.15

      // 3. Apply translations using hardware-accelerated translate3d
      if (dotRef.current) {
        const dotScale = isHovering ? 2.2 : 1
        dotRef.current.style.transform = `translate3d(${dot.x - 6}px, ${dot.y - 6}px, 0) scale(${dotScale})`
      }

      if (ringRef.current) {
        const ringSize = isHovering ? 60 : 40
        const ringOffset = ringSize / 2
        
        ringRef.current.style.width = `${ringSize}px`
        ringRef.current.style.height = `${ringSize}px`
        ringRef.current.style.transform = `translate3d(${ring.x - ringOffset}px, ${ring.y - ringOffset}px, 0)`
      }

      animationId = requestAnimationFrame(tick)
    }

    animationId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseover', handleMouseOver)
      cancelAnimationFrame(animationId)
    }
  }, [])

  // Only render on non-touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Gold dot */}
      <div
        ref={dotRef}
        className="custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          background: '#c9a84c',
          borderRadius: '50%',
          width: '12px',
          height: '12px',
          opacity: 0,
          willChange: 'transform',
          transition: 'transform 0.15s ease-out, opacity 0.3s ease',
        }}
      />
      {/* Follower ring */}
      <div
        ref={ringRef}
        className="custom-cursor-follower"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          border: '1px solid rgba(201, 168, 76, 0.5)',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          opacity: 0,
          willChange: 'transform, width, height',
          transition: 'width 0.25s ease-out, height 0.25s ease-out, opacity 0.3s ease',
        }}
      />
    </>
  )
}

export default CustomCursor
