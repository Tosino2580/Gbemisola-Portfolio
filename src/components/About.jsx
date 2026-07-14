import { useState } from 'react'
import { Camera } from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeUp, SlideIn, FadeIn } from './AnimationHelpers'

const About = () => {
  const [imageLoaded, setImageLoaded] = useState(false)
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

          {/* LEFT: Image */}
          <SlideIn direction="left">
            <div className="relative">
              {/* Main image frame */}
              <div className="relative w-full max-w-[420px] mx-auto lg:mx-0">
                {/* Decorative offset block */}
                <div className="absolute -top-5 -left-5 w-full h-full border border-gold/20" />

                <div className="w-full h-[520px] photo-placeholder relative overflow-hidden">
                  <img
                    src="/src/assets/photos/About.jpeg"
                    alt="Gbemisola Kamar - About"
                    className={`w-full h-full object-cover object-top transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 photo-placeholder">
                      <Camera size={28} strokeWidth={1} />
                      <p>about.jpg</p>
                      <p className="text-ivory-dim/30 text-center text-[0.6rem] leading-relaxed px-4">
                        Add a portrait to<br/>src/assets/photos/about.jpg
                      </p>
                    </div>
                  )}
                </div>

                {/* Gold accent line bottom */}
                <div className="absolute -bottom-5 -right-5 w-full h-full border border-gold/10" />
              </div>

              {/* Floating experience card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 bottom-12 glass-card p-5 hidden lg:block"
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
