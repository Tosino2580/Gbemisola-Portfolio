import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Camera, ChevronLeft, ChevronRight } from 'lucide-react'
import { FadeUp } from './AnimationHelpers'

const GALLERY_ITEMS = [
  // Studio
  { id: 1, file: 'DSC0003.webp', category: 'Studio', height: 'normal' },
  { id: 2, file: 'DSC0021.webp', category: 'Studio', height: 'tall' },
  { id: 3, file: 'DSC0032.webp', category: 'Studio', height: 'tall' },
  { id: 4, file: 'DSC0047.webp', category: 'Studio', height: 'normal' },
  { id: 5, file: 'DSC0070.webp', category: 'Studio', height: 'tall' },
  { id: 6, file: 'DSC1092_1.webp', category: 'Studio', height: 'tall' },
  { id: 7, file: '738bd68a-c4d5-4831-ac9c-2e9e47a8b283.jpeg', category: 'Studio', height: 'normal' },
  { id: 8, file: 'DSC0005 (1).webp', category: 'Studio', height: 'tall' },
  { id: 9, file: 'DSC0274_2 (1).webp', category: 'Studio', height: 'tall' },

  // Outdoor
  { id: 10, file: 'DSC0016.webp', category: 'Outdoor', height: 'normal' },
  { id: 11, file: 'DSC0027.webp', category: 'Outdoor', height: 'tall' },
  { id: 12, file: 'DSC0052.webp', category: 'Outdoor', height: 'normal' },
  { id: 13, file: 'DSC0078.webp', category: 'Outdoor', height: 'normal' },
  { id: 14, file: 'DSC0347.webp', category: 'Outdoor', height: 'normal' },
  { id: 15, file: '5a0d8dc6-7a4c-4643-af59-5110e72f8d6e.jpeg', category: 'Outdoor', height: 'tall' },
  { id: 16, file: 'DSC0016 (1).webp', category: 'Outdoor', height: 'normal' },
  { id: 17, file: 'DSC0052_1_1.webp', category: 'Outdoor', height: 'tall' },

  // Streetwear
  { id: 18, file: 'DSC0026.webp', category: 'Streetwear', height: 'tall' },
  { id: 19, file: 'DSC0043.webp', category: 'Streetwear', height: 'normal' },
  { id: 20, file: 'DSC0064.webp', category: 'Streetwear', height: 'normal' },
  { id: 21, file: 'IMG_2374.webp', category: 'Streetwear', height: 'tall' },
  { id: 22, file: 'a37e3410-866b-4b8c-9f4c-ba92b7811b13.jpeg', category: 'Streetwear', height: 'normal' },
  { id: 23, file: 'DSC0043_1.webp', category: 'Streetwear', height: 'normal' },
  { id: 24, file: 'DSC0074_1.webp', category: 'Streetwear', height: 'tall' },

  // Close-up
  { id: 25, file: 'DSC0012.webp', category: 'Close-up', height: 'tall' },
  { id: 26, file: 'DSC0040.webp', category: 'Close-up', height: 'tall' },
  { id: 27, file: 'DSC0065.webp', category: 'Close-up', height: 'normal' },
  { id: 28, file: 'DSC0085.webp', category: 'Close-up', height: 'tall' },
  { id: 29, file: 'DSC0281.webp', category: 'Close-up', height: 'normal' },
  { id: 30, file: 'DSC0072.webp', category: 'Close-up', height: 'normal' },
]

const FILTERS = ['All', 'Studio', 'Outdoor', 'Streetwear', 'Close-up']
const INITIAL_ITEMS_COUNT = 9

const GalleryItem = ({ item, onClick }) => {
  const [loaded, setLoaded] = useState(false)
  const heightClass = item.height === 'tall' ? 'h-[380px]' : 'h-[260px]'

  return (
    <div
      className={`masonry-item ${heightClass} relative overflow-hidden group cursor-none`}
      onClick={() => onClick(item)}
    >
      <img
        src={`/photos/${item.file}`}
        alt={`Gbemisola Kamar - Gallery - ${item.category}`}
        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setLoaded(true)}
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />

      {!loaded && (
        <div className={`absolute inset-0 photo-placeholder ${heightClass}`}>
          <Camera size={24} strokeWidth={1} />
          <p>{item.category}</p>
        </div>
      )}

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-obsidian/60 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-5">
        <div className="flex items-center justify-between w-full">
          <span className="section-label">{item.category}</span>
          <ZoomIn size={18} className="text-gold" />
        </div>
      </div>

      {/* Tag */}
      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="glass-card px-3 py-1 text-[0.6rem] tracking-[0.2em] uppercase text-gold font-body">
          {item.category}
        </span>
      </div>
    </div>
  )
}

const Lightbox = ({ items, currentIndex, onClose, onPrev, onNext }) => {
  const currentItem = items[currentIndex]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onPrev, onNext, onClose])

  return (
    <AnimatePresence>
      {currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9000] flex items-center justify-between bg-obsidian/95 backdrop-blur-xl px-4 md:px-12 select-none"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-ivory-dim hover:text-gold transition-colors z-50 p-2 cursor-none"
          >
            <X size={28} />
          </button>

          {/* Left Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
            className="text-ivory-dim hover:text-gold transition-colors z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 cursor-none disabled:opacity-20"
            disabled={items.length <= 1}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image Container */}
          <motion.div
            key={currentItem.id}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/photos/${currentItem.file}`}
              alt={currentItem.category}
              className="w-full h-full object-contain max-h-[72vh] border border-white/5"
            />
            {/* Status counter and title */}
            <div className="flex flex-col items-center mt-4">
              <span className="section-label text-gold text-xs">{currentItem.category}</span>
              <p className="font-body text-ivory-dim/60 text-xs mt-1">
                {currentIndex + 1} / {items.length}
              </p>
            </div>
          </motion.div>

          {/* Right Arrow */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
            className="text-ivory-dim hover:text-gold transition-colors z-50 p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/5 cursor-none disabled:opacity-20"
            disabled={items.length <= 1}
          >
            <ChevronRight size={24} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [visibleCount, setVisibleCount] = useState(INITIAL_ITEMS_COUNT)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filtered = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === activeFilter)

  const visibleItems = filtered.slice(0, visibleCount)

  // Reset pagination count on filter change
  useEffect(() => {
    setVisibleCount(INITIAL_ITEMS_COUNT)
  }, [activeFilter])

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filtered.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filtered.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="gallery" className="section-padding bg-obsidian relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(201,168,76,0.5) 0%, transparent 60%)',
        }}
      />

      <div className="container-gk">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeUp>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="gold-line w-12" />
              <span className="section-label">Moments</span>
              <div className="gold-line w-12" />
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4rem)] text-ivory leading-tight">
              The Gallery
            </h2>
            <p className="font-body text-ivory-dim/60 text-sm mt-3 tracking-[0.1em]">
              Capturing different styles, angles, and stories
            </p>
          </FadeUp>

          {/* Filter Tabs */}
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`font-body text-[0.68rem] tracking-[0.25em] uppercase px-6 py-3 border transition-all duration-300 cursor-none ${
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

        {/* Masonry Grid */}
        <motion.div layout className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="masonry-item"
              >
                <GalleryItem
                  item={item}
                  onClick={() => setLightboxIndex(index)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
        {filtered.length > visibleCount && (
          <FadeUp delay={0.1}>
            <div className="text-center mt-12">
              <button
                onClick={() => setVisibleCount((prev) => prev + INITIAL_ITEMS_COUNT)}
                className="btn-gold"
              >
                <span>Load More</span>
              </button>
            </div>
          </FadeUp>
        )}
      </div>

      {/* Lightbox system */}
      {lightboxIndex >= 0 && (
        <Lightbox
          items={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(-1)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  )
}

export default Gallery
