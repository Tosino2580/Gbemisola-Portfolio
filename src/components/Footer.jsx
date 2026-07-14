import { Heart } from 'lucide-react'
import {
  InstagramIcon,
  TwitterXIcon,
  YoutubeIcon,
  FacebookIcon,
  TikTokIcon,
} from './SocialIcons'

const footerSocials = [
  { Icon: InstagramIcon, href: 'https://instagram.com/gbemisolakamar', label: 'Instagram' },
  { Icon: TikTokIcon, href: 'https://tiktok.com/@gbemisolakamar', label: 'TikTok' },       // UPDATE ME
  { Icon: TwitterXIcon, href: 'https://twitter.com/gbemisolakamar', label: 'Twitter / X' }, // UPDATE ME
  { Icon: YoutubeIcon, href: 'https://youtube.com/@gbemisolakamar', label: 'YouTube' },     // UPDATE ME
  { Icon: FacebookIcon, href: 'https://facebook.com/gbemisolakamar', label: 'Facebook' },   // UPDATE ME
]

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Model Card', href: '#model-card' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-obsidian border-t border-gold/10 pt-16 pb-8">
      <div className="container-gk">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 border border-gold/40 flex items-center justify-center">
                <span className="font-display text-gold text-lg font-semibold leading-none">GK</span>
              </div>
              <div>
                <p className="font-display text-ivory tracking-[0.15em] text-sm font-medium leading-none">
                  GBEMISOLA
                </p>
                <p className="font-display text-gold tracking-[0.25em] text-xs font-light">
                  KAMAR
                </p>
              </div>
            </div>
            <p className="font-body text-ivory-dim/50 text-xs leading-[1.9] max-w-[220px]">
              Nigerian fashion model. Bringing elegance and culture to every frame.
              Available for bookings worldwide.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="section-label mb-6">Navigation</p>
            <ul className="space-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="font-body text-ivory-dim/50 hover:text-gold text-xs tracking-[0.12em] uppercase transition-colors duration-300"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="section-label mb-6">Get in Touch</p>
            <div className="space-y-4 mb-8">
              <div>
                <p className="section-label text-[0.55rem] mb-1">Email</p>
                <a
                  href="mailto:kamargbemisola@gmail.com"
                  className="font-body text-ivory-dim/60 hover:text-gold text-xs transition-colors duration-300"
                >
                  kamargbemisola@gmail.com
                </a>
              </div>
              <div>
                <p className="section-label text-[0.55rem] mb-1">Location</p>
                <p className="font-body text-ivory-dim/60 text-xs">Lagos, Nigeria</p>
              </div>
              <div>
                <p className="section-label text-[0.55rem] mb-1">Instagram</p>
                <a
                  href="https://instagram.com/gbemisolakamar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-ivory-dim/60 hover:text-gold text-xs transition-colors duration-300"
                >
                  @gbemisolakamar
                </a>
              </div>
            </div>

            {/* Social icons row */}
            <div className="flex items-center gap-2 flex-wrap">
              {footerSocials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="w-8 h-8 border border-white/10 hover:border-gold/50 flex items-center justify-center text-ivory-dim/40 hover:text-gold transition-all duration-300"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-line mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-ivory-dim/30 text-xs tracking-[0.12em]">
            © 2025 Gbemisola Kamar. All rights reserved.
          </p>
          <p className="font-body text-ivory-dim/25 text-xs tracking-[0.12em] flex items-center gap-1">
            Crafted with <Heart size={10} className="text-gold/60 fill-gold/40 mx-1" /> elegance
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
