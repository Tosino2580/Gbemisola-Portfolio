import { FadeUp, SlideIn, StaggerContainer, StaggerItem } from './AnimationHelpers'

const stats = [
  { label: 'Height', value: 'TBD', unit: '' },
  { label: 'Bust', value: 'TBD', unit: '' },
  { label: 'Waist', value: 'TBD', unit: '' },
  { label: 'Hips', value: 'TBD', unit: '' },
  { label: 'Dress Size', value: 'TBD', unit: '' },
  { label: 'Shoe Size', value: 'TBD', unit: '' },
  { label: 'Hair', value: 'Black', unit: '' },
  { label: 'Eyes', value: 'Dark Brown', unit: '' },
]

const ModelCard = () => {
  return (
    <section id="model-card" className="section-padding bg-obsidian relative overflow-hidden">
      {/* Large decorative text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-bold text-[20vw] text-white/[0.015] leading-none tracking-widest whitespace-nowrap"
        >
          GK
        </span>
      </div>

      <div className="container-gk">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT: Header */}
          <div>
            <FadeUp>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-gold" />
                <span className="section-label">Comp Card</span>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4rem)] text-ivory leading-tight mb-6">
                Model<br />
                <span className="text-gold-gradient font-semibold">Statistics</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-body text-ivory-dim/60 text-sm leading-[1.9] max-w-sm">
                Professional measurements and details for casting directors,
                designers, and brands. For the most current stats, please
                reach out directly.
              </p>
            </FadeUp>

            {/* Card identity block */}
            <FadeUp delay={0.3}>
              <div className="mt-10 glass-card p-6 border border-gold/10 max-w-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-gold/40 flex items-center justify-center flex-shrink-0">
                    <span className="font-display text-gold font-semibold text-lg">GK</span>
                  </div>
                  <div>
                    <p className="font-display text-ivory text-xl font-medium leading-tight">Gbemisola Kamar</p>
                    <p className="section-label mt-1">Fashion Model</p>
                    <p className="font-body text-ivory-dim/50 text-xs mt-1">Lagos, Nigeria</p>
                  </div>
                </div>
                <div className="gold-line mt-5" />
                <div className="flex justify-between mt-4">
                  <div>
                    <p className="section-label">Specialty</p>
                    <p className="font-body text-ivory text-xs mt-1">Clothing</p>
                  </div>
                  <div>
                    <p className="section-label">Represented</p>
                    <p className="font-body text-ivory text-xs mt-1">Self-Managed</p>
                  </div>
                  <div>
                    <p className="section-label">Available</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                      <span className="font-body text-ivory text-xs">Yes</span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT: Stats Grid */}
          <SlideIn direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-px bg-gold/10">
              {stats.map(({ label, value, unit }) => (
                <div
                  key={label}
                  className="bg-obsidian p-6 group hover:bg-obsidian-mid transition-colors duration-300 relative"
                >
                  <p className="section-label mb-3">{label}</p>
                  <p className="font-display text-3xl text-ivory font-light group-hover:text-gold transition-colors duration-300">
                    {value}
                    {unit && <span className="text-base ml-1 text-ivory-dim/50">{unit}</span>}
                  </p>
                  {/* Hover gold accent */}
                  <div className="absolute bottom-0 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
                </div>
              ))}
            </div>

            <p className="font-body text-ivory-dim/40 text-xs mt-4 text-center tracking-[0.15em]">
              * MEASUREMENTS TO BE UPDATED
            </p>
          </SlideIn>
        </div>
      </div>
    </section>
  )
}

export default ModelCard
