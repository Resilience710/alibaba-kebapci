import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const QUICK_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.menu', to: '/menu' },
  { key: 'nav.story', to: '/story' },
  { key: 'nav.gallery', to: '/gallery' },
  { key: 'nav.contact', to: '/contact' },
]

const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/alibabakarakoy/', icon: 'IG' },
  { label: 'TripAdvisor', href: 'https://www.tripadvisor.com/Restaurant_Review-g293974-d26681841-Reviews-Ali_Baba_Kebap_Karakoy-Istanbul.html', icon: 'TA' },
  { label: 'Google Maps', href: 'https://www.google.com/maps/dir/?api=1&destination=Kılıç+Ali+Paşa+Mescidi+Sk.+No:8,+Beyoğlu,+Istanbul,+Turkey', icon: 'G' },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-charcoal border-t border-cream/10">
      {/* Golden accent line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, rgba(212, 168, 83, 0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* ── Brand ── */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <img
                src="/images/logo-sign.jpg"
                alt="Ali Baba Kebap"
                className="w-10 h-10 object-contain rounded transition-transform duration-300 group-hover:scale-110"
                style={{ filter: 'drop-shadow(0 0 8px rgba(204, 85, 0, 0.3))' }}
              />
              <div className="leading-none">
                <div className="font-serif text-xl text-cream tracking-wide">Ali Baba</div>
                <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase mt-0.5">Kebapçısı</div>
              </div>
            </Link>
            <p className="text-cream/35 text-xs leading-relaxed mb-2 font-light">{t('footer.tagline')}</p>
            <p className="text-cream/35 text-xs font-light">{t('footer.hours')}</p>

            {/* Social links */}
            <div className="flex gap-2 mt-6">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 border border-cream/15 hover:border-terracotta/70 text-cream/35 hover:text-terracotta text-[10px] font-medium flex items-center justify-center transition-all duration-200"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="font-serif text-cream text-lg mb-5">{t('footer.links')}</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(link => (
                <li key={link.key}>
                  <Link
                    to={link.to}
                    className="text-cream/40 hover:text-terracotta text-xs tracking-wide transition-colors duration-200 font-light"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="font-serif text-cream text-lg mb-5">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <address className="text-cream/40 text-xs leading-relaxed not-italic font-light">
                {t('map.address')}
              </address>
              <div>
                <a
                  href="tel:+902122506061"
                  className="text-cream/40 hover:text-terracotta text-xs transition-colors duration-200 font-light block"
                >
                  {t('map.phone')}
                </a>
              </div>
              <div>
                <a
                  href="mailto:info@alibabakebapci.com"
                  className="text-cream/40 hover:text-terracotta text-xs transition-colors duration-200 font-light block"
                >
                  info@alibabakebapci.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/8 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-cream/25 text-[11px] tracking-wide">{t('footer.rights')}</p>
          <p className="text-cream/20 text-[10px] tracking-wide">
            Karaköy, Beyoğlu — Istanbul
          </p>
        </div>

      </div>

      {/* Spacer so mobile sticky bar doesn't cover footer content */}
      <div className="h-16 md:hidden" />
    </footer>
  )
}
