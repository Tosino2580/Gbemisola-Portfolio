import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { FadeUp, SlideIn } from './AnimationHelpers'
import {
  InstagramIcon,
  TwitterXIcon,
  YoutubeIcon,
  FacebookIcon,
  TikTokIcon,
} from './SocialIcons'

// ─────────────────────────────────────────────────────────────────────────────
// EmailJS Configuration
// ─────────────────────────────────────────────────────────────────────────────
// STEP 1: Create a free account at https://www.emailjs.com
// STEP 2: Create an Email Service (Gmail / Outlook / etc.) → copy "Service ID"
// STEP 3: Create an Email Template → copy "Template ID"
// STEP 4: Go to Account → copy your "Public Key"
// STEP 5: Paste all three values below:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // e.g. 'AbCdEfGhIjKlMnOp'
// ─────────────────────────────────────────────────────────────────────────────

// Social links — update URLs with Gbemisola's actual profiles
const SOCIALS = [
  {
    id: 'instagram',
    Icon: InstagramIcon,
    label: 'Instagram',
    handle: '@gbemisolakamar',
    url: 'https://instagram.com/gbemisolakamar',
  },
  {
    id: 'tiktok',
    Icon: TikTokIcon,
    label: 'TikTok',
    handle: '@gbemisolakamar',
    url: 'https://tiktok.com/@gbemisolakamar', // UPDATE ME
  },
  {
    id: 'twitter',
    Icon: TwitterXIcon,
    label: 'Twitter / X',
    handle: '@gbemisolakamar',
    url: 'https://twitter.com/gbemisolakamar', // UPDATE ME
  },
  {
    id: 'youtube',
    Icon: YoutubeIcon,
    label: 'YouTube',
    handle: 'Gbemisola Kamar',
    url: 'https://youtube.com/@gbemisolakamar', // UPDATE ME
  },
  {
    id: 'facebook',
    Icon: FacebookIcon,
    label: 'Facebook',
    handle: 'Gbemisola Kamar',
    url: 'https://facebook.com/gbemisolakamar', // UPDATE ME
  },
]

const Toast = ({ type, message }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.95 }}
    className={`fixed bottom-8 right-8 z-[9999] flex items-center gap-3 px-6 py-4 glass-card border ${
      type === 'success' ? 'border-gold/40 text-gold' : 'border-red-500/40 text-red-400'
    }`}
  >
    {type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
    <span className="font-body text-sm">{message}</span>
  </motion.div>
)

const Contact = () => {
  const [toast, setToast] = useState(null)
  const [sending, setSending] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const showToast = (type, message) => {
    setToast({ type, message })
    setTimeout(() => setToast(null), 4000)
  }

  const onSubmit = async (data) => {
    setSending(true)
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject || 'Portfolio Inquiry',
          message: data.message,
          to_email: 'kamargbemisola@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      )
      showToast('success', 'Message sent! Gbemisola will be in touch soon.')
      reset()
    } catch {
      showToast('error', 'Failed to send. Email directly: kamargbemisola@gmail.com')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section-padding bg-obsidian relative overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)' }}
      />

      <div className="container-gk">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT: Info */}
          <div>
            <FadeUp>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-px bg-gold" />
                <span className="section-label">Contact</span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="font-display font-light text-[clamp(2.5rem,5vw,4rem)] text-ivory leading-tight mb-6">
                Let&apos;s Work<br />
                <span className="text-gold-gradient font-semibold">Together</span>
              </h2>
            </FadeUp>

            <div className="gold-line w-full mb-8" />

            <FadeUp delay={0.2}>
              <p className="font-body text-ivory-dim/70 text-sm leading-[1.9] mb-10 max-w-sm">
                Whether you&apos;re a brand looking for your next campaign face, a designer
                seeking a model for your collection, or a photographer wanting to collaborate —
                I&apos;d love to hear from you.
              </p>
            </FadeUp>

            {/* Email direct */}
            <FadeUp delay={0.3}>
              <a
                href="mailto:kamargbemisola@gmail.com"
                className="group flex items-center gap-4 mb-10"
              >
                <div className="w-10 h-10 border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <Send size={14} className="text-gold" />
                </div>
                <div>
                  <p className="section-label mb-1">Email</p>
                  <p className="font-body text-ivory-dim text-sm group-hover:text-gold transition-colors duration-300">
                    kamargbemisola@gmail.com
                  </p>
                </div>
              </a>
            </FadeUp>

            {/* Socials */}
            <FadeUp delay={0.4}>
              <div>
                <p className="section-label mb-5">Follow &amp; Connect</p>
                <div className="flex flex-wrap gap-3">
                  {SOCIALS.map(({ id, Icon, label, handle, url }) => (
                    <a
                      key={id}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label}: ${handle}`}
                      title={`${label}: ${handle}`}
                      className="group flex items-center gap-2 px-4 py-3 border border-white/10 hover:border-gold/50 transition-all duration-300 glass-card"
                    >
                      <span className="text-ivory-dim/50 group-hover:text-gold transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-body text-[0.65rem] tracking-[0.15em] text-ivory-dim/50 group-hover:text-ivory-dim transition-colors duration-300 uppercase">
                        {label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT: Form */}
          <SlideIn direction="right" delay={0.2}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8" noValidate>

              {/* Name */}
              <div>
                <label className="section-label block mb-2" htmlFor="contact-name">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your Name"
                  className="form-input"
                  {...register('name', { required: 'Name is required' })}
                />
                {errors.name && (
                  <p className="font-body text-red-400/80 text-xs mt-1">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="section-label block mb-2" htmlFor="contact-email">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  className="form-input"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
                  })}
                />
                {errors.email && (
                  <p className="font-body text-red-400/80 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Subject */}
              <div>
                <label className="section-label block mb-2" htmlFor="contact-subject">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Booking / Collaboration / General Inquiry"
                  className="form-input"
                  {...register('subject')}
                />
              </div>

              {/* Message */}
              <div>
                <label className="section-label block mb-2" htmlFor="contact-message">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project, shoot, or campaign..."
                  className="form-input resize-none"
                  style={{ borderBottom: '1px solid rgba(201,168,76,0.25)' }}
                  {...register('message', { required: 'Message is required' })}
                />
                {errors.message && (
                  <p className="font-body text-red-400/80 text-xs mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <button
                id="contact-submit"
                type="submit"
                disabled={sending}
                className="btn-gold w-full disabled:opacity-50"
              >
                {sending ? (
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-4 h-4 border border-current border-t-transparent rounded-full"
                    />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Send Message <Send size={14} />
                  </span>
                )}
              </button>

              <p className="font-body text-ivory-dim/30 text-xs text-center tracking-[0.1em]">
                Responses within 24–48 hours
              </p>
            </form>
          </SlideIn>
        </div>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {toast && <Toast type={toast.type} message={toast.message} />}
      </AnimatePresence>
    </section>
  )
}

export default Contact
