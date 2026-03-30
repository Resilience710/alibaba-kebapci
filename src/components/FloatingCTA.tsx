import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const PHONE_HREF = 'tel:+902122506061'

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Desktop floating call button (bottom-right) ── */}
      <a
        href={PHONE_HREF}
        aria-label="Hemen ara"
        className={`fixed bottom-8 right-8 z-40 hidden md:flex items-center gap-2.5 bg-terracotta hover:bg-terracotta-light text-white px-5 py-3.5 shadow-2xl shadow-terracotta/30 transition-all duration-300 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span className="text-[12px] font-medium tracking-wide">Hemen Ara</span>
      </a>

      {/* ── Mobile sticky bottom bar ── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex border-t border-cream/10 bg-charcoal/97 backdrop-blur-xl">
        {/* Call */}
        <a
          href={PHONE_HREF}
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-cream/70 hover:text-terracotta active:bg-cream/5 transition-colors duration-150"
          aria-label="Bizi arayın"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="text-[10px] font-medium tracking-[0.15em] uppercase">Ara</span>
        </a>

        <div className="w-px bg-cream/10 self-stretch" />

        {/* Menu */}
        <Link
          to="/menu"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 text-cream/70 hover:text-terracotta active:bg-cream/5 transition-colors duration-150"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
          </svg>
          <span className="text-[10px] font-medium tracking-[0.15em] uppercase">Menü</span>
        </Link>

        <div className="w-px bg-cream/10 self-stretch" />

        {/* Rezervasyon */}
        <Link
          to="/reservations"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 bg-terracotta/15 text-terracotta hover:bg-terracotta/25 active:bg-terracotta/35 transition-colors duration-150"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-[10px] font-medium tracking-[0.15em] uppercase">Rezerv</span>
        </Link>
      </div>
    </>
  )
}
