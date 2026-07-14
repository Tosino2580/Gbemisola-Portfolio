import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Camera } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from './AnimationHelpers'

// Portfolio items — mapped to real uploaded photos
const PORTFOLIO_ITEMS = [
  { id: 1, file: 'DSC0005.webp',    category: 'Editorial',  height: 'tall'   },
  { id: 2, file: 'DSC0030.webp',    category: 'Lookbook',   height: 'normal' },
  { id: 3, file: 'DSC0049.webp',    category: 'Editorial',  height: 'tall'   },
  { id: 4, file: 'DSC0080_1.webp',  category: 'Commercial', height: 'normal' },
  { id: 5, file: 'DSC0274_2.webp',  category: 'Lookbook',   height: 'tall'   },
  { id: 6, file: 'DSC0287_1.webp',  category: 'Commercial', height: 'normal' },
  { id: 7, file: 'DSC0377.webp',    category: 'Editorial',  height: 'normal' },
  { id: 8, file: 'DSC1072.webp',    category: 'Lookbook',   height: 'tall'   },
  { id: 9, file: 'IMG_2371.webp',   category: 'Commercial', height: 'normal' },
]

const FILTERS = ['All', 'Editorial', 'Lookbook', 'Commercial']

const PortfolioItem = ({ item, onClick }) => {
  const [loaded, setLoaded] = useState(false)
  const heightClass = item.height === 'tall' ? 'h-[380px]' : 'h-[260px]'

  return (
    <div
      className={`masonry-item ${heightClass} relative overflow-hidden group cursor-none`}
      onClick={() => onClick(item)}
    >
      {/* Image */}
      <img
        src={`/src/assets/photos/${item.file}`}
        alt={`Gbemisola Kamar - ${item.category}`}
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />

      {/* Placeholder shown when image not loaded */}
      {!loaded && (
        <div className={`absolute inset-0 photo-placeholder ${heightClass}`}>
          <Camera size={24} strokeWidth={1} />
          <p>{item.file}</p>
        </div>
      )}

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
        <div className="flex items-center justify-between w-full">
          <span className="section-label">{item.category}</span>
          <ZoomIn size={18} className="text-gold" />
        </div>
      </div>

      {/* Category tag */}
      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="glass-card px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase text-gold font-body">
          {item.category}
        </span>
      </div>
    </div>
  )
}

// Lightbox modal
const Lightbox = ({ item, onClose }) => (
  <AnimatePresence>
    {item && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9000] flex items-center justify-center bg-obsidian/95 backdrop-blur-xl"
        onClick={onClose}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-ivory-dim hover:text-gold transition-colors"
        >
          <X size={28} />
        </button>
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl max-h-[85vh] w-full mx-6"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={`/src/assets/photos/${item.file}`}
            alt={item.category}
            className="w-full h-full object-contain max-h-[80vh]"
          />
          <p className="section-label text-center mt-4">{item.category}</p>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filtered = activeFilter === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(i => i.category === activeFilter)

  return (
    <section id="portfolio" className="section-padding bg-obsidian-light relative overflow-hidden">
      {/* Background stripe */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, rgba(201,168,76,0.3) 0px, rgba(201,168,76,0.3) 1px, transparent 1px, transparent 60px)',
        }}
      />

      <div className="container-gk">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeUp>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="gold-line w-12" />
              <span className="section-label">Gallery</span>
              <div className="gold-line w-12" />
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4rem)] text-ivory leading-tight">
              The Portfolio
            </h2>
            <p className="font-body text-ivory-dim/60 text-sm mt-3 tracking-[0.1em]">
              A curated selection of work
            </p>
          </FadeUp>

          {/* Filter tabs */}
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`font-body text-[0.68rem] tracking-[0.25em] uppercase px-6 py-3 border transition-all duration-300 ${
                    activeFilter === f
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-white/10 text-ivory-dim/60 hover:border-gold/40 hover:text-ivory-dim'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Masonry grid */}
        <motion.div
          layout
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="masonry-item"
              >
                <PortfolioItem item={item} onClick={setLightboxItem} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <FadeUp delay={0.3}>
          <div className="text-center mt-16">
            <p className="font-body text-ivory-dim/50 text-xs tracking-[0.2em] mb-6">
              MORE WORK AVAILABLE ON REQUEST
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold"
            >
              <span>Inquire Now</span>
            </button>
          </div>
        </FadeUp>
      </div>

      {/* Lightbox */}
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  )
}

export default Portfolio
