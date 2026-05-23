import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { HeroSection } from "@/sections/hero-section"
import { AboutSection } from "@/sections/about-section"
import { ServicesSection } from "@/sections/services-section"
import { PortfolioSection } from "@/sections/portfolio-section"
import { TestimonialsSection } from "@/sections/testimonials-section"
import { ContactSection } from "@/sections/contact-section"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
