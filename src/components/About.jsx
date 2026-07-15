import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { FadeUp, SlideIn } from './AnimationHelpers'

// 5 clothing-focused images from the photos folder
const CAROUSEL_IMAGES = [
  { file: 'About.jpeg',      label: 'Portrait' },
  { file: 'DSC0005.webp',    label: 'Editorial' },
  { file: 'DSC0274_2.webp',  label: 'Lookbook' },
  { file: 'DSC0026.webp',    label: 'Streetwear' },
  { file: 'DSC0043.webp',    label: 'Fashion' },
  { file: 'DSC0049.webp',    label: 'Editorial' },
]

const INTERVAL_MS = 5000

const AboutCarousel = () => {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1) // 1 = forward, -1 = backward

  const goTo = useCallback((index, dir) => {
    setDirection(dir)
    setCurrent(index)
  }, [])

  const prev = useCallback(() => {
    const idx = (current - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length
    goTo(idx, -1)
  }, [current, goTo])

  const next = useCallback(() => {
    const idx = (current + 1) % CAROUSEL_IMAGES.length
    goTo(idx, 1)
  }, [current, goTo])

  // Auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % CAROUSEL_IMAGES.length)
      setDirection(1)
    }, INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  const variants = {
    enter: (dir) => ({ opacity: 0, scale: 1.04, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, scale: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, scale: 0.97, x: dir > 0 ? -40 : 40 }),
  }

  return (
    <div className="relative w-full max-w-[420px] mx-auto lg:mx-0">
      {/* Decorative border frame */}
      <div className="absolute -top-5 -left-5 w-full h-full border border-gold/20 pointer-events-none" />
      <div className="absolute -bottom-5 -right-5 w-full h-full border border-gold/10 pointer-events-none" />

      {/* Carousel window */}
      <div className="relative w-full h-[520px] overflow-hidden bg-[#111]">
        <AnimatePresence mode="sync" custom={direction}>
          <motion.img
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            src={`/photos/${CAROUSEL_IMAGES[current].file}`}
            alt={`Gbemisola Kamar - ${CAROUSEL_IMAGES[current].label}`}
            className="absolute inset-0 w-full h-full object-cover object-top"
            onError={(e) => { e.currentTarget.style.opacity = '0' }}
          />
        </AnimatePresence>

        {/* Gradient overlay at bottom for label */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-obsidian/80 to-transparent pointer-events-none" />

        {/* Image label */}
        <div className="absolute bottom-4 left-5 z-10">
          <span className="section-label text-gold/80">
            {CAROUSEL_IMAGES[current].label}
          </span>
        </div>

        {/* Slide counter */}
        <div className="absolute bottom-4 right-5 z-10">
          <span className="font-body text-ivory-dim/50 text-[0.6rem] tracking-[0.2em]">
            {String(current + 1).padStart(2, '0')} / {String(CAROUSEL_IMAGES.length).padStart(2, '0')}
          </span>
        </div>

        {/* Prev / Next arrow buttons */}
        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-obsidian/50 border border-gold/20 text-ivory-dim hover:text-gold hover:border-gold/60 hover:bg-obsidian/80 transition-all duration-300 cursor-none"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-obsidian/50 border border-gold/20 text-ivory-dim hover:text-gold hover:border-gold/60 hover:bg-obsidian/80 transition-all duration-300 cursor-none"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {CAROUSEL_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? 1 : -1)}
            aria-label={`Go to slide ${i + 1}`}
            className="cursor-none transition-all duration-300 rounded-full"
            style={{
              width: i === current ? '24px' : '6px',
              height: '6px',
              background: i === current ? '#c9a84c' : 'rgba(201,168,76,0.25)',
            }}
          />
        ))}
      </div>

      {/* Auto-progress bar */}
      <div className="relative mt-2 h-px w-full bg-gold/10 overflow-hidden">
        <motion.div
          key={current}
          className="h-full bg-gold/50"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: INTERVAL_MS / 1000, ease: 'linear' }}
        />
      </div>
    </div>
  )
}

const About = () => {
  return (
    <section id="about" className="section-padding bg-obsidian relative overflow-hidden">
      {/* Background subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.6) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container-gk">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT: Carousel */}
          <SlideIn direction="left">
            <div className="relative">
              <AboutCarousel />

              {/* Floating experience card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 bottom-20 glass-card p-5 hidden lg:block"
              >
                <p className="font-display text-3xl text-gold font-semibold">Fashion</p>
                <p className="section-label mt-1">Clothing Specialist</p>
              </motion.div>
            </div>
          </SlideIn>

          {/* RIGHT: Text */}
          <div>
            {/* Section label */}
            <FadeUp delay={0}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-gold" />
                <span className="section-label">About Me</span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4rem)] leading-[1.05] text-ivory mb-6">
                Born in Nigeria.<br />
                <span className="text-gold-gradient font-semibold">Dressed for<br />the World.</span>
              </h2>
            </FadeUp>

            <div className="gold-line w-full mb-8" />

            <FadeUp delay={0.2}>
              <p className="font-body text-ivory-dim/80 text-sm leading-[1.9] mb-6">
                My name is <strong className="text-ivory font-medium">Gbemisola Kamar</strong> — a Nigerian fashion
                model with a passion for clothing that transcends mere fabric and thread. To me, fashion is a
                living, breathing language — one I was born to speak.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="font-body text-ivory-dim/70 text-sm leading-[1.9] mb-10">
                Rooted in the rich cultural heritage of Nigeria, I bring authenticity, confidence, and a
                distinctly modern sensibility to every collaboration. Whether it&apos;s a sophisticated editorial
                shoot, a vibrant lookbook, or a commercial campaign — I show up fully, powerfully, and
                unapologetically myself.
              </p>
            </FadeUp>

            {/* Values grid */}
            <FadeUp delay={0.4}>
              <div className="grid grid-cols-2 gap-6 mb-10">
                {[
                  { title: 'Authenticity', desc: 'Every look tells a real story' },
                  { title: 'Elegance', desc: 'Grace in every frame' },
                  { title: 'Versatility', desc: 'From casual to couture' },
                  { title: 'Culture', desc: 'Nigerian beauty, global stage' },
                ].map(({ title, desc }) => (
                  <div key={title} className="border-l border-gold/30 pl-4">
                    <p className="font-display text-ivory text-base font-medium">{title}</p>
                    <p className="font-body text-ivory-dim/60 text-xs mt-1">{desc}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.5}>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold"
              >
                <span>Get in Touch</span>
              </button>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
