import HeroSection from '../components/HeroSection'
import GoogleReviewsSection from '../components/GoogleReviewsSection'
import AboutSection from '../components/AboutSection'
import MenuPreview from '../components/MenuPreview'
import PhotoGallery from '../components/PhotoGallery'
import CTASection from '../components/CTASection'
import MapSection from '../components/MapSection'
import PageTransition from '../components/PageTransition'

export default function HomePage() {
  return (
    <PageTransition>
      {/* 1. Cinematic Hero — emotional first impression */}
      <HeroSection />

      {/* 2. About/Story Preview — heritage & identity */}
      <AboutSection />

      {/* 3. Menu Preview — featured dishes, CTA to /menu */}
      <MenuPreview />

      {/* 4. Gallery Preview — real restaurant visuals */}
      <PhotoGallery />

      {/* 5. Google Reviews — live social proof */}
      <GoogleReviewsSection />

      {/* 7. CTA — WhatsApp/Instagram/Maps action bar */}
      <CTASection />

      {/* 8. Map — location & directions */}
      <MapSection />
    </PageTransition>
  )
}
