import { useState, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import ScrollReveal from './ScrollReveal'

interface GalleryImage {
  id: number
  src: string
  alt: string
}

const GALLERY_IMAGES: GalleryImage[] = [
  // Real restaurant photos first
  {
    id: 1,
    src: '/images/exterior-night.jpg',
    alt: 'Ali Baba Kebap — gece dış mekan görünümü',
  },
  {
    id: 2,
    src: '/images/dining-interior.jpg',
    alt: 'Ali Baba Kebapçısı iç mekan — yeşil duvar ve kadife koltuklar',
  },
  {
    id: 3,
    src: '/images/table-setting.jpg',
    alt: 'Ali Baba Kebapçısı — özenle hazırlanmış servis masası',
  },
  {
    id: 4,
    src: '/images/logo-sign.jpg',
    alt: 'Ali Baba Kebap neon tabela',
  },
  {
    id: 5,
    src: '/images/awning-lights.jpg',
    alt: 'Ali Baba Kebap tente ve dekoratif ışıklar',
  },
  // Supplementary food images from menu data
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=900&q=80',
    alt: 'Ocakbaşında sizzling Adana kebap',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=900&q=80',
    alt: 'Antep baklavası — fıstıklı ve tereyağlı',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1544025162-d76538e92b66?auto=format&fit=crop&w=900&q=80',
    alt: 'Ocakbaşı karışık tabak — taze ızgaradan',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80',
    alt: 'Lale bardaklarında Türk çayı',
  },
]

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null)
  const { t } = useLanguage()

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const navigate = useCallback((dir: 1 | -1) => {
    setLightbox(prev => {
      if (!prev) return null
      const idx = GALLERY_IMAGES.findIndex(img => img.id === prev.id)
      const next = (idx + dir + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
      return GALLERY_IMAGES[next]
    })
  }, [])

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal className="text-center mb-14">
          <span className="section-subtitle">{t('gallery.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>{t('gallery.title')}</h2>
          <div className="section-divider" />
        </ScrollReveal>

        {/* Bento-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
          {GALLERY_IMAGES.map((image, index) => (
            <ScrollReveal key={image.id} delay={index * 0.06}>
              <button
                className={`relative overflow-hidden group cursor-pointer block w-full ${
                  index === 0 ? 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto' : 'aspect-square'
                }`}
                onClick={() => setLightbox(image)}
                aria-label={`View: ${image.alt}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onLoad={e => (e.target as HTMLImageElement).classList.add('loaded')}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/45 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 transform">
                    <div className="w-10 h-10 border border-cream/80 flex items-center justify-center">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/97 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={e => { e.stopPropagation(); navigate(-1) }}
            aria-label="Previous image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />

          {/* Next */}
          <button
            className="absolute right-4 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={e => { e.stopPropagation(); navigate(1) }}
            aria-label="Next image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Caption */}
          <p className="absolute bottom-5 text-cream/40 text-xs text-center tracking-wide px-4">
            {lightbox.alt}
          </p>
        </div>
      )}
    </section>
  )
}
