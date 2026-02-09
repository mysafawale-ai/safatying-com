import { DynamicHeroSlider } from "@/components/dynamic-hero-slider"
import { DynamicAboutSection } from "@/components/dynamic-about-section"
import { DynamicContactForm } from "@/components/dynamic-contact-form"
import { GallerySection } from "@/components/gallery-section"
import { DynamicServicesSection } from "@/components/dynamic-services-section"
import { DynamicFooter } from "@/components/dynamic-footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppFloat } from "@/components/whatsapp-float"

// Domain: safatying.com
// Brand: Safa Tying Service
// Location: India

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DynamicHeroSlider location="India" />
      <DynamicAboutSection location="India" />
      <DynamicContactForm location="India" domain="safatying.com" />
      <GallerySection />
      <DynamicServicesSection location="India" domain="safatying.com" />
      <DynamicFooter location="India" domain="safatying.com" />
      <WhatsAppFloat />
    </main>
  )
}
