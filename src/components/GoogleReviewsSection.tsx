import { useLanguage } from '../contexts/LanguageContext'
import { useGoogleReviews, type GoogleReview } from '../hooks/useGoogleReviews'
import { googleConfig } from '../config/env'
import ScrollReveal from './ScrollReveal'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`Rating: ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-[#FBBC05]' : 'text-cream/15'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name, photoUrl }: { name: string; photoUrl: string }) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        loading="lazy"
        className="w-10 h-10 rounded-full object-cover border border-cream/20 shadow-sm"
      />
    )
  }
  const initials = name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-terracotta to-orange-700 flex flex-col items-center justify-center flex-shrink-0 shadow-sm">
      <span className="text-cream text-sm font-semibold font-serif tracking-wide">{initials}</span>
    </div>
  )
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const snippet = review.text.length > 180 ? review.text.slice(0, 180).trimEnd() + '...' : review.text

  return (
    <div className="premium-card flex flex-col gap-5 p-6 md:p-8 h-full min-w-[300px] md:min-w-0 md:w-full snap-start transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-terracotta/10 group bg-charcoal-800 border-cream/10 hover:border-cream/20">
      {/* Stars & Google Icon */}
      <div className="flex justify-between items-start">
        <Stars rating={review.rating} />
        {/* Google icon */}
        <div className="flex-shrink-0 bg-white p-1.5 rounded-full shadow-sm">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="text-cream/80 text-[15px] leading-relaxed font-light flex-1">
        "{snippet}"
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-4 mt-auto pt-5 border-t border-cream/10">
        <Avatar name={review.authorName} photoUrl={review.photoUrl} />
        <div>
          <p className="text-cream font-medium tracking-wide text-sm">{review.authorName}</p>
          <p className="text-cream-muted text-xs mt-0.5">{review.relativeTime}</p>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="premium-card flex flex-col gap-5 p-6 md:p-8 h-full min-w-[300px] md:min-w-0 md:w-full snap-start bg-charcoal-800 border-cream/10">
      <div className="flex justify-between items-start">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="w-4 h-4 bg-cream/10 rounded animate-pulse" />
          ))}
        </div>
        <div className="w-7 h-7 bg-cream/10 rounded-full animate-pulse" />
      </div>
      <div className="space-y-3 flex-1 mt-2">
        <div className="h-4 bg-cream/10 animate-pulse rounded" />
        <div className="h-4 bg-cream/10 animate-pulse rounded w-11/12" />
        <div className="h-4 bg-cream/10 animate-pulse rounded w-4/5" />
        <div className="h-4 bg-cream/10 animate-pulse rounded w-2/3" />
      </div>
      <div className="flex items-center gap-4 mt-auto pt-5 border-t border-cream/10">
        <div className="w-10 h-10 rounded-full bg-cream/10 animate-pulse" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-cream/10 animate-pulse rounded w-1/2" />
          <div className="h-3 bg-cream/10 animate-pulse rounded w-1/3" />
        </div>
      </div>
    </div>
  )
}

export default function GoogleReviewsSection() {
  const { t } = useLanguage()
  const { reviews, status } = useGoogleReviews(googleConfig.mapsApiKey, googleConfig.placeId)

  const googleMapsUrl = googleConfig.placeId 
    ? `https://www.google.com/maps/place/?q=place_id:${googleConfig.placeId}`
    : 'https://maps.google.com/'

  const displayReviews = reviews.slice(0, 3)

  return (
    <section className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cream/10 via-charcoal to-charcoal" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Header */}
        <ScrollReveal direction="up" className="text-center md:text-left mb-10">
          <span className="section-subtitle bg-charcoal-800 px-4 py-1.5 rounded-full shadow-sm border border-cream/5 inline-block mb-4">
            {t('google.reviews.badge')}
          </span>
          <h2 className="section-title whitespace-pre-line">{t('google.reviews.title')}</h2>
        </ScrollReveal>

        {/* 2. Rating Summary Card */}
        <ScrollReveal direction="up" delay={0.1} className="mb-12">
          <div className="premium-card p-6 md:p-8 flex items-center justify-between flex-col md:flex-row gap-6 bg-gradient-to-br from-charcoal-800 to-charcoal border-terracotta/20">
            {/* Left/Top side: Google Logo & Rating */}
            <div className="flex items-center gap-6 w-full md:w-auto flex-col sm:flex-row text-center sm:text-left">
              <div className="bg-white p-3 rounded-2xl shadow-lg shrink-0">
                <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-1">
                  <span className="text-3xl md:text-4xl font-serif font-bold text-cream">{t('google.reviews.rating')}</span>
                  <div className="flex bg-charcoal-700/50 px-2 py-1 rounded-full border border-cream/5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[#FBBC05]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="text-cream-muted text-sm tracking-wide">
                  {t('google.reviews.count')}
                </div>
              </div>
            </div>

            {/* Right side: CTA */}
            <div className="w-full md:w-auto">
              <a 
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full md:w-auto flex justify-center items-center group py-4 px-8 text-[13px] hover:shadow-lg hover:shadow-terracotta/20 transition-all font-semibold uppercase tracking-widest"
              >
                <span>{t('google.reviews.cta')}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* 3. Reviews Grid (Horizontal Scroll on Mobile, 3 Columns on Desktop) */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-6 pb-8 md:pb-0 snap-x snap-mandatory scrollbar-hide">
            {status === 'loading'
              ? Array.from({ length: 3 }).map((_, i) => (
                  <ScrollReveal key={`skeleton-${i}`} delay={0.2 + i * 0.1} direction="up" className="snap-start min-w-[85vw] sm:min-w-[400px] md:min-w-0">
                    <SkeletonCard />
                  </ScrollReveal>
                ))
              : displayReviews.map((r, i) => (
                  <ScrollReveal key={r.id} delay={0.2 + i * 0.1} direction="up" className="snap-start min-w-[85vw] sm:min-w-[400px] md:min-w-0">
                    <ReviewCard review={r} />
                  </ScrollReveal>
                ))}
          </div>
        </div>

        {/* 4. Trust Note */}
        <ScrollReveal direction="up" delay={0.4} className="text-center mt-12 md:mt-16">
          <p className="inline-flex items-center justify-center gap-2 text-[11px] text-cream-muted uppercase tracking-widest border border-cream/10 px-4 py-2 rounded-full bg-charcoal-800/50">
            <svg className="w-3.5 h-3.5 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            {t('google.reviews.verified')}
          </p>
        </ScrollReveal>

      </div>
    </section>
  )
}
