import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import ScrollReveal from './ScrollReveal'

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 lg:py-32 bg-charcoal grill-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* ── Images ── */}
          <ScrollReveal direction="left" className="relative order-2 lg:order-1">
            {/* Decorative frame */}
            <div className="absolute -top-5 -left-5 w-40 h-40 border border-terracotta/20 pointer-events-none z-0" />
            <div className="absolute -bottom-5 -right-5 w-40 h-40 border border-terracotta/10 pointer-events-none z-0" />

            {/* Main image — dining interior */}
            <div className="relative overflow-hidden aspect-[3/4] z-10">
              <img
                src="/images/dining-interior.jpg"
                alt="Ali Baba Kebapçısı iç mekan — yeşil duvar ve kadife koltuklar"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </div>

            {/* Secondary image — table setting */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 z-20 w-36 sm:w-44 aspect-square overflow-hidden border-4 border-charcoal shadow-2xl">
              <img
                src="/images/table-setting.jpg"
                alt="Ali Baba Kebapçısı — özenle hazırlanmış servis"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating stat card */}
            <div className="absolute top-6 -right-2 sm:-right-6 z-20 bg-terracotta px-6 py-4 shadow-xl">
              <div className="font-serif text-2xl text-cream font-bold leading-none">{t('about.stat1')}</div>
              <div className="text-cream/80 text-[9px] tracking-[0.3em] uppercase mt-1">{t('about.stat1sub')}</div>
            </div>
          </ScrollReveal>

          {/* ── Text ── */}
          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <span className="section-subtitle">{t('about.badge')}</span>
            <h2
              className="section-title mb-0"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('about.title')}
            </h2>
            <div className="section-divider !mx-0 !mt-6" />

            <p className="text-cream/65 leading-relaxed text-base mb-5 font-light">
              {t('about.p1')}
            </p>
            <p className="text-cream/65 leading-relaxed text-base mb-10 font-light">
              {t('about.p2')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-terracotta pl-5">
                <div className="font-serif text-xl text-cream">{t('about.stat1')}</div>
                <div className="text-cream/40 text-[10px] tracking-[0.3em] uppercase mt-1">{t('about.stat1sub')}</div>
              </div>
              <div className="border-l-2 border-terracotta pl-5">
                <div className="font-serif text-xl text-cream">{t('about.stat2')}</div>
                <div className="text-cream/40 text-[10px] tracking-[0.3em] uppercase mt-1">{t('about.stat2sub')}</div>
              </div>
            </div>

            <Link to="/story" className="btn-primary inline-block">
              {t('about.badge')}
            </Link>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
