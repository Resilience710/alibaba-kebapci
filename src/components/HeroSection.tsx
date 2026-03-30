import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

// ─────────────────────────────────────────────────────────────────────────────
// Slide definitions
// Each slide pairs an image with a distinct Ken Burns direction so consecutive
// slides always feel different.  kbFrom → kbTo animate over 8 s (linear).
// ─────────────────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    // Full facade night — bold opening shot
    src: '/images/exterior-night.jpg',
    alt: 'Ali Baba Kebap — Karaköy cephesi, gece',
    kbFrom: { scale: 1,    x: '0%',    y: '0%'   },
    kbTo:   { scale: 1.08, x: '-1%',   y: '-0.5%' },
  },
  {
    // Green awning with fairy lights — warm atmosphere
    src: '/images/awning-lights.jpg',
    alt: 'Ali Baba Kebap — Yeşil tente, ışıklar',
    kbFrom: { scale: 1.06, x: '0%',    y: '0.5%'  },
    kbTo:   { scale: 1,    x: '0%',    y: '-0.5%' },
  },
  {
    // Lush interior with green living wall — premium feel
    src: '/images/dining-interior.jpg',
    alt: 'Ali Baba Kebap — Yeşil duvar, iç mekan',
    kbFrom: { scale: 1,    x: '1%',    y: '0%'   },
    kbTo:   { scale: 1.08, x: '-1%',   y: '0%'   },
  },
  {
    // Intimate table setting — invitation to dine
    src: '/images/table-setting.jpg',
    alt: 'Ali Baba Kebap — Masa düzeni, tabaklar',
    kbFrom: { scale: 1.06, x: '-1%',   y: '-0.5%' },
    kbTo:   { scale: 1,    x: '1%',    y: '0.5%'  },
  },
]

const INTERVAL_MS  = 3000   // time each slide is shown
const FADE_MS      =  600   // crossfade duration in ms
const PAUSE_MS     = 6000   // pause duration after manual interaction

// ─────────────────────────────────────────────────────────────────────────────

export default function HeroSection() {
  const { t } = useLanguage()

  const [current, setCurrent]       = useState(0)
  const [hovered, setHovered]       = useState(false)
  const [manualPaused, setManualPaused] = useState(false)
  const paused = hovered || manualPaused

  const resumeTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touchStartX     = useRef<number | null>(null)

  // ── Interaction helpers ────────────────────────────────────────────────────

  const scheduleResume = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = setTimeout(() => setManualPaused(false), PAUSE_MS)
  }, [])

  const goTo = useCallback((index: number) => {
    setCurrent((index + SLIDES.length) % SLIDES.length)
    setManualPaused(true)
    scheduleResume()
  }, [scheduleResume])

  const prev = useCallback(() => goTo(current - 1), [current, goTo])
  const next = useCallback(() => goTo(current + 1), [current, goTo])

  // ── Auto-play ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused])

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => () => { if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current) }, [])

  // ── Touch / swipe ─────────────────────────────────────────────────────────
  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) delta < 0 ? next() : prev()
    touchStartX.current = null
  }

  return (
    <section
      className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >

      {/* ─── Background slides (stacked, crossfade via opacity) ──────────── */}
      {SLIDES.map((slide, i) => {
        const isActive = i === current
        return (
          <div
            key={`layer-${i}`}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease-in-out`,
              zIndex: isActive ? 1 : 0,
            }}
          >
            {/*
              Ken Burns: each slide gets a unique initial→animate direction.
              Key changes active→inactive to restart animation on next visit.
            */}
            <motion.div
              key={isActive ? `kb-active-${i}` : `kb-idle-${i}`}
              className="absolute inset-0 will-change-transform"
              initial={slide.kbFrom}
              animate={isActive ? slide.kbTo : slide.kbFrom}
              transition={{ duration: 4, ease: 'linear' }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-center"
                loading="eager"
                draggable={false}
              />
            </motion.div>
          </div>
        )
      })}

      {/* ─── Cinematic overlays ───────────────────────────────────────────── */}
      {/* Base darken */}
      <div className="absolute inset-0 z-10 bg-charcoal/55" />
      {/* Bottom-to-dark vignette (ensures CTA readability) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-charcoal/25 via-transparent to-charcoal" />
      {/* Left-right edge vignette */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />
      {/* Warm terracotta hint */}
      <div className="absolute inset-0 z-10 bg-gradient-to-br from-terracotta/[0.04] via-transparent to-transparent" />

      {/* ─── Decorative corner lines ─────────────────────────────────────── */}
      <div className="absolute top-8 left-8 w-20 h-20 border-t border-l border-cream/10 z-20 hidden md:block" />
      <div className="absolute bottom-28 right-8 w-20 h-20 border-b border-r border-cream/10 z-20 hidden md:block" />

      {/* ─── Content overlay ─────────────────────────────────────────────── */}
      <div className="relative z-20 text-center px-5 sm:px-8 max-w-5xl mx-auto">

        {/* Logo badge */}
        <motion.div
          className="flex flex-col items-center mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/images/logo-sign.jpg"
            alt="Ali Baba Kebap Logo"
            className="w-28 h-28 sm:w-36 sm:h-36 object-contain rounded-lg shadow-2xl mb-4"
            style={{ filter: 'drop-shadow(0 0 30px rgba(204, 85, 0, 0.3))' }}
          />
          <div className="flex items-center gap-4">
            <div className="h-px w-10 bg-terracotta/70" />
            <span className="text-terracotta text-[11px] tracking-[0.45em] uppercase font-medium">
              {t('hero.badge')}
            </span>
            <div className="h-px w-10 bg-terracotta/70" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="font-serif font-bold text-cream text-shadow-hero leading-[1.05] mb-7"
          style={{ fontSize: 'clamp(2.8rem, 9vw, 6.5rem)', whiteSpace: 'pre-line' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          {t('hero.title')}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-cream/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          <Link to="/menu" className="btn-primary w-full sm:w-auto min-w-[200px] text-center">
            {t('hero.cta.menu')}
          </Link>
          <Link to="/reservations" className="btn-outline w-full sm:w-auto min-w-[200px] text-center">
            {t('hero.cta.book')}
          </Link>
        </motion.div>

        {/* Instagram subtle link */}
        <motion.div
          className="mt-6 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.6 }}
        >
          <a
            href="https://www.instagram.com/alibabakarakoy/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cream/40 hover:text-cream/70 text-[11px] tracking-[0.2em] uppercase transition-colors duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            @alibabakarakoy
          </a>
        </motion.div>
      </div>

      {/* ─── Arrow buttons ────────────────────────────────────────────────── */}
      <button
        onClick={prev}
        aria-label="Önceki slayt"
        className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center border border-cream/15 hover:border-terracotta/60 text-cream/40 hover:text-terracotta bg-charcoal/20 backdrop-blur-sm transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        aria-label="Sonraki slayt"
        className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center border border-cream/15 hover:border-terracotta/60 text-cream/40 hover:text-terracotta bg-charcoal/20 backdrop-blur-sm transition-all duration-200"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* ─── Dot indicators ───────────────────────────────────────────────── */}
      <div className="absolute bottom-20 md:bottom-14 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Slayt ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? 'w-6 h-[5px] bg-terracotta'
                : 'w-[5px] h-[5px] bg-cream/30 hover:bg-cream/60'
            }`}
          />
        ))}
      </div>

      {/* ─── Slide counter (top-right, desktop) ──────────────────────────── */}
      <div className="hidden md:block absolute top-28 right-8 z-20 text-cream/25 text-[10px] tracking-[0.35em] font-light tabular-nums">
        {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
      </div>

      {/* ─── Scroll cue ───────────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <div className="w-px bg-gradient-to-b from-transparent to-terracotta scroll-cue-line" />
        <span className="text-terracotta text-[9px] tracking-[0.4em] uppercase">Scroll</span>
      </motion.div>

    </section>
  )
}
