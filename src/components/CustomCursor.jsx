import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CustomCursor = () => {
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Dot — tight spring
  const dotX = useSpring(mouseX, { damping: 25, stiffness: 350 })
  const dotY = useSpring(mouseY, { damping: 25, stiffness: 350 })

  // Follower ring — loose spring (lags behind)
  const ringX = useSpring(mouseX, { damping: 40, stiffness: 150 })
  const ringY = useSpring(mouseY, { damping: 40, stiffness: 150 })

  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 6)
      mouseY.set(e.clientY - 6)
    }

    const expand = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(2.5)'
      if (ringRef.current) {
        ringRef.current.style.width = '60px'
        ringRef.current.style.height = '60px'
      }
    }

    const shrink = () => {
      if (dotRef.current) dotRef.current.style.transform = 'scale(1)'
      if (ringRef.current) {
        ringRef.current.style.width = '40px'
        ringRef.current.style.height = '40px'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    const attachListeners = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', expand)
        el.addEventListener('mouseleave', shrink)
      })
    }

    // Attach after a brief delay to let DOM settle
    const timer = setTimeout(attachListeners, 500)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(timer)
    }
  }, [mouseX, mouseY])

  // Only render on non-touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Gold dot */}
      <motion.div
        ref={dotRef}
        className="custom-cursor"
        style={{ x: dotX, y: dotY }}
      />
      {/* Follower ring */}
      <motion.div
        ref={ringRef}
        className="custom-cursor-follower"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-14px',
          translateY: '-14px',
        }}
      />
    </>
  )
}

export default CustomCursor
