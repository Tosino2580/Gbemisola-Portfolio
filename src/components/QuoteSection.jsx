import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FadeUp } from './AnimationHelpers'

const QuoteSection = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60])

  return (
    <section ref={ref} className="relative overflow-hidden py-32 bg-obsidian-light">
      {/* Parallax gold blobs */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-[-20%] right-[10%] w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(196,147,122,0.05) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Fine diagonal stripe */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(135deg, rgba(201,168,76,0.5) 0px, rgba(201,168,76,0.5) 1px, transparent 1px, transparent 40px)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 text-center relative z-10">
        {/* Opening mark */}
        <FadeUp>
          <span className="font-display text-[8rem] leading-none text-gold/10 block -mb-8 select-none">&ldquo;</span>
        </FadeUp>

        <FadeUp delay={0.15}>
          <blockquote className="font-display font-light text-[clamp(1.6rem,3.5vw,2.8rem)] text-ivory leading-[1.4] tracking-wide">
            Fashion is not just clothing —{' '}
            <em className="text-gold not-italic font-medium">it is a language.</em>{' '}
            And Gbemisola speaks it{' '}
            <em className="text-gold not-italic font-medium">fluently.</em>
          </blockquote>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="flex items-center justify-center gap-4 mt-10">
            <div className="gold-line w-16" />
            <span className="section-label">Gbemisola Kamar</span>
            <div className="gold-line w-16" />
          </div>
        </FadeUp>

        {/* Three pillars */}
        <FadeUp delay={0.45}>
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-xl mx-auto">
            {[
              { icon: '✦', label: 'Elegance' },
              { icon: '✦', label: 'Confidence' },
              { icon: '✦', label: 'Culture' },
            ].map(({ icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <span className="text-gold text-xs">{icon}</span>
                <span className="section-label">{label}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

export default QuoteSection
