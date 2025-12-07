"use client"

import { useEffect, useState } from "react"
import { ChevronDown, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/luxury-modern-villa-exterior-twilight-with-pool-an.jpg" alt="Luxury Villa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-transparent to-charcoal/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-sm md:text-base tracking-[0.4em] uppercase mb-6">Welcome to JK Developers</p>
          <h1 className="text-warm-white text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-6 text-balance">
            Crafting Extraordinary
            <br />
            <span className="italic text-gold">Living Spaces</span>
          </h1>
          <p className="text-warm-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-sans font-light leading-relaxed">
            Discover premium plots and luxury villas in Hyderabad&apos;s most prestigious locations
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-gold hover:bg-gold/90 text-charcoal font-sans text-sm tracking-wider uppercase px-8 py-6 transition-transform hover:scale-105"
            >
              Explore Properties
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-warm-white/40 text-warm-white hover:bg-warm-white/10 font-sans text-sm tracking-wider uppercase px-8 py-6 transition-transform hover:scale-105 bg-transparent"
            >
              Schedule a Visit
            </Button>
          </div>

          {/* Location Badge */}
          <div className="mt-16 flex items-center justify-center gap-2 text-warm-white/60">
            <MapPin className="w-4 h-4 text-gold" />
            <span className="text-sm tracking-wider font-sans">Hyderabad, Telangana</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-gold/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden lg:block" />
    </section>
  )
}
