import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const NAV_LINKS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.menu', href: '/menu' },
  { key: 'nav.story', href: '/story' },
  { key: 'nav.gallery', href: '/gallery' },
  { key: 'nav.contact', href: '/contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileOpen
          ? 'bg-charcoal/97 backdrop-blur-xl shadow-2xl shadow-black/50 border-b border-cream/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <img
              src="/images/logo-sign.jpg"
              alt="Ali Baba Kebap"
              className="w-10 h-10 object-contain rounded transition-transform duration-300 group-hover:scale-110"
              style={{ filter: 'drop-shadow(0 0 8px rgba(204, 85, 0, 0.3))' }}
            />
            <div className="leading-none hidden sm:block">
              <div className="font-serif text-lg text-cream tracking-wide">Ali Baba</div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase">Kebap</div>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map(link => {
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.key}
                  to={link.href}
                  className={`relative text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-terracotta' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {t(link.key)}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-terracotta" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3">

            {/* Phone — xl only */}
            <a
              href="tel:+902122506061"
              className="hidden xl:flex items-center gap-1.5 text-cream/50 hover:text-terracotta transition-colors duration-200"
              aria-label="Bizi arayın"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-[11px] tracking-wide">0212 250 60 61</span>
            </a>

            {/* Instagram icon — lg+ */}
            <a
              href="https://www.instagram.com/alibabakarakoy/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex w-7 h-7 items-center justify-center border border-cream/15 hover:border-terracotta/70 text-cream/40 hover:text-terracotta transition-all duration-200"
              aria-label="Instagram"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>

            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="text-[11px] font-medium tracking-[0.2em] text-cream/60 hover:text-terracotta border border-cream/20 hover:border-terracotta/60 px-3 py-1.5 transition-all duration-200"
              aria-label={`Switch to ${language === 'en' ? 'Turkish' : 'English'}`}
            >
              {language === 'en' ? 'TR' : 'EN'}
            </button>

            {/* Reserve CTA */}
            <Link to="/reservations" className="hidden sm:block btn-primary text-[11px]">
              {t('nav.book')}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden flex flex-col gap-[5px] p-3"
              aria-label="Toggle navigation"
            >
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${
                  isMobileOpen ? 'rotate-45 translate-y-[6px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 ${
                  isMobileOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${
                  isMobileOpen ? '-rotate-45 -translate-y-[6px]' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-cream/10 py-6 space-y-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.key}
                to={link.href}
                className={`block py-3 px-2 text-[11px] tracking-[0.25em] uppercase font-medium transition-colors ${
                  location.pathname === link.href ? 'text-terracotta' : 'text-cream/70 hover:text-cream'
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <Link to="/reservations" className="btn-primary block text-center text-[11px]">
                {t('nav.book')}
              </Link>
              <div className="flex gap-3">
                <a
                  href="tel:+902122506061"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-cream/15 hover:border-terracotta/50 text-cream/60 hover:text-terracotta text-[11px] tracking-wide transition-all duration-200"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  0212 250 60 61
                </a>
                <a
                  href="https://www.instagram.com/alibabakarakoy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-cream/15 hover:border-terracotta/50 text-cream/60 hover:text-terracotta text-[11px] tracking-wide transition-all duration-200"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
