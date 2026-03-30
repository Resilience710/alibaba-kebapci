import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useMenuItems } from '../hooks/useMenuItems'
import { type MenuItemDoc } from '../services/menuService'
import ScrollReveal from './ScrollReveal'

// Featured items by static id (fallback) or chef special flag (Firestore)
const FEATURED_STATIC_IDS = ['6', '9', '11', '12', '13', '15']

function pickFeatured(items: MenuItemDoc[]): MenuItemDoc[] {
  const byId = items.filter(item => FEATURED_STATIC_IDS.includes(item.id))
  if (byId.length >= 3) return byId.slice(0, 6)
  return items.filter(item => item.isChefSpecial).slice(0, 6)
}

export default function MenuPreview() {
  const { language, t } = useLanguage()
  const { items, loading } = useMenuItems()
  const featured = pickFeatured(items)

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 grill-texture" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="section-subtitle">{t('menuPreview.badge')}</span>
          <h2 className="section-title mb-2">{t('menuPreview.title')}</h2>
          <div className="section-divider" />
        </ScrollReveal>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="premium-card rounded-sm overflow-hidden animate-pulse">
                  <div className="h-48 bg-cream/10" />
                  <div className="p-5 space-y-2">
                    <div className="h-4 bg-cream/10 rounded w-2/3" />
                    <div className="h-3 bg-cream/8 rounded w-full" />
                  </div>
                </div>
              ))
            : featured.map((item, index) => (
                <ScrollReveal key={item.id} delay={index * 0.1}>
                  <MenuPreviewCard item={item} language={language} t={t} />
                </ScrollReveal>
              ))}
        </div>

        {/* CTA */}
        <ScrollReveal className="text-center mt-14" delay={0.3}>
          <Link to="/menu" className="btn-primary inline-block">
            {t('menuPreview.cta')}
          </Link>
          <p className="text-cream-muted text-xs mt-4 tracking-wide">
            {t('menuPreview.note')}
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

function MenuPreviewCard({
  item,
  language,
  t,
}: {
  item: MenuItemDoc
  language: string
  t: (key: string) => string
}) {
  const name = language === 'en' ? item.nameEn : item.nameTr
  const desc = language === 'en' ? item.descriptionEn : item.descriptionTr

  return (
    <div className="premium-card group rounded-sm overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={item.imageUrl}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onLoad={e => (e.target as HTMLImageElement).classList.add('loaded')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {item.isChefSpecial && (
            <span className="text-[9px] bg-terracotta text-cream px-2 py-0.5 tracking-[0.2em] uppercase font-medium">
              {t('menu.badge.special')}
            </span>
          )}
          {item.dietary === 'spicy' && (
            <span className="text-[9px] bg-red-900/80 text-cream px-2 py-0.5 tracking-wide uppercase">
              {t('menu.badge.spicy')}
            </span>
          )}
        </div>

        {/* Price badge */}
        <div className="absolute bottom-3 right-3">
          <span className="glass-card text-cream text-sm font-semibold px-3 py-1.5 rounded-sm">
            ₺{item.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-lg text-cream mb-2 group-hover:text-terracotta transition-colors duration-300">
          {name}
        </h3>
        <p className="text-cream-muted text-sm leading-relaxed line-clamp-2">
          {desc}
        </p>
      </div>
    </div>
  )
}
