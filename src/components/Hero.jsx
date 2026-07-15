import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Camera } from 'lucide-react'

// Letter-by-letter animation for the main title
const AnimatedTitle = ({ text, className }) => {
  const letters = text.split('')
  return (
    <span className={className} aria-label={text}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 60, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.4 + i * 0.04,
            ease: [0.215, 0.61, 0.355, 1],
          }}
          style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </span>
  )
}

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [imageLoaded, setImageLoaded] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY, currentTarget } = e
      const rect = containerRef.current?.getBoundingClientRect()
      if (!rect) return
      setMousePos({
        x: ((clientX - rect.left) / rect.width - 0.5) * 30,
        y: ((clientY - rect.top) / rect.height - 0.5) * 15,
      })
    }
    const el = containerRef.current
    el?.addEventListener('mousemove', handleMouseMove)
    return () => el?.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-obsidian"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
          }}
          animate={{
            x: mousePos.x * 0.5,
            y: mousePos.y * 0.5,
            scale: [1, 1.05, 1],
          }}
          transition={{ scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(196,147,122,0.06) 0%, transparent 70%)',
          }}
          animate={{
            x: mousePos.x * -0.3,
            y: mousePos.y * -0.3,
          }}
        />
        {/* Noise overlay */}
        <div className="noise-overlay" />
      </div>

      {/* Fine grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 w-full container-gk">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-screen py-28 lg:py-28 pt-32">

          {/* LEFT: Text Content */}
          <div className="flex flex-col justify-center">
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="w-8 h-px bg-gold" />
              <span className="section-label">Fashion Model</span>
            </motion.div>

            {/* Main Title — animated letter by letter */}
            <div className="overflow-visible mb-2">
              <h1 className="font-display font-light leading-[0.9] tracking-[0.06em]">
                <span className="block whitespace-nowrap text-[clamp(2.2rem,7vw,7rem)] text-ivory">
                  <AnimatedTitle text="GBEMISOLA" className="" />
                </span>
                <span className="block whitespace-nowrap text-[clamp(2.2rem,7vw,7rem)] text-gold-gradient font-semibold tracking-[0.12em]">
                  <AnimatedTitle text="KAMAR" className="" />
                </span>
              </h1>
            </div>

            {/* Gold divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1.0, ease: 'easeOut' }}
              style={{ transformOrigin: 'left' }}
              className="w-16 h-px bg-gold my-6"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="font-body font-light text-ivory-dim tracking-[0.25em] text-sm uppercase mb-10"
            >
              Nigerian Clothing Model
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.25 }}
              className="font-body text-ivory-dim/70 text-sm leading-relaxed max-w-md mb-12"
            >
              A rising voice in Nigerian fashion — bringing elegance, culture,
              and modern sophistication to every frame, every runway, every look.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold"
              >
                <span>View Portfolio</span>
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-body text-[0.7rem] tracking-[0.25em] uppercase text-ivory-dim hover:text-gold transition-colors duration-300 flex items-center gap-2"
              >
                Book a Session <span className="text-gold">→</span>
              </button>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex gap-8 mt-16 pt-8 border-t border-gold/10"
            >
              {[
                { val: 'Nigeria', label: 'Origin' },
                { val: 'Clothing', label: 'Specialty' },
                { val: '∞', label: 'Potential' },
              ].map(({ val, label }) => (
                <div key={label}>
                  <p className="font-display text-2xl text-gold font-semibold">{val}</p>
                  <p className="section-label mt-1">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Hero Image — visible on all screens */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
            className="relative flex justify-center lg:justify-end items-center h-full"
            style={{
              transform: `perspective(1000px) rotateX(${mousePos.y * 0.02}deg) rotateY(${mousePos.x * -0.02}deg)`,
              transition: 'transform 0.1s ease',
            }}
          >
            {/* Image frame */}
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px] h-[420px] sm:h-[520px] lg:h-[600px]">
              {/* Decorative frame lines */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t border-l border-gold/40" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b border-r border-gold/40" />
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t border-r border-gold/20" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b border-l border-gold/20" />

              {/* Main image / placeholder */}
              <div className="w-full h-full photo-placeholder relative overflow-hidden">
                <img
                  src="/photos/HERO.webp"
                  alt="Gbemisola Kamar - Fashion Model"
                  className={`w-full h-full object-cover object-top transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 photo-placeholder">
                    <Camera size={32} strokeWidth={1} />
                    <p>HERO.webp</p>
                    <p className="text-ivory-dim/30 text-center text-[0.6rem] leading-relaxed px-4">
                      Add a portrait photo to<br/>public/photos/HERO.webp
                    </p>
                  </div>
                )}
              </div>

              {/* Floating badge — desktop only so it doesn't clip on mobile */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-12 top-1/2 -translate-y-1/2 glass-card p-4 w-36 hidden sm:block"
              >
                <p className="font-display text-gold text-2xl font-semibold">GK</p>
                <p className="section-label mt-1">Lagos, Nigeria</p>
                <div className="gold-line mt-2" />
              </motion.div>

              {/* Floating tag */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-4 lg:-right-8 bottom-16 lg:bottom-24 glass-card p-3"
              >
                <p className="section-label">Available for Bookings</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  <span className="font-body text-ivory text-xs">Open to Work</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group"
        aria-label="Scroll down"
      >
        <span className="section-label group-hover:text-ivory-dim transition-colors duration-300">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.div>
      </motion.button>

      {/* Vertical text decorators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4"
      >
        <div className="gold-line-v h-20" />
        <span
          className="section-label"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Gbemisola Kamar © 2025
        </span>
        <div className="gold-line-v h-20" />
      </motion.div>
    </section>
  )
}

export default Hero
