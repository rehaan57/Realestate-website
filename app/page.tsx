import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import PropertiesSection from "@/components/properties-section"
import WhyChooseUs from "@/components/why-choose-us"
import LocationsSection from "@/components/locations-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <PropertiesSection />
      <WhyChooseUs />
      <LocationsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
