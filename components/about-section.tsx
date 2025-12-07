"use client"

import { useEffect, useRef, useState } from "react"
import { Building2, Users, Calendar, Award } from "lucide-react"

const stats = [
  { icon: Building2, value: "150+", label: "Projects Delivered" },
  { icon: Users, value: "2500+", label: "Happy Families" },
  { icon: Calendar, value: "25+", label: "Years Experience" },
  { icon: Award, value: "100%", label: "On-Time Delivery" },
]

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div
            className={`relative transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="/luxury-villa-exterior-daytime-with-landscaping.jpg" alt="Luxury Villa" className="w-full h-48 object-cover" />
                <img src="/premium-residential-plot-with-trees-and-greenery.jpg" alt="Premium Plot" className="w-full h-64 object-cover" />
              </div>
              <div className="pt-8 space-y-4">
                <img src="/modern-luxury-villa-interior-living-room.jpg" alt="Villa Interior" className="w-full h-64 object-cover" />
                <img src="/gated-community-entrance-with-fountain.jpg" alt="Gated Community" className="w-full h-48 object-cover" />
              </div>
            </div>
            {/* Decorative Frame */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-gold/30 -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-sans">About Us</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6 leading-tight">
              Building Dreams,
              <br />
              <span className="italic text-primary">Creating Legacies</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-sans leading-relaxed">
              <p>
                For over two decades, JK Developers has been at the forefront of luxury real estate in Hyderabad,
                transforming landscapes into prestigious addresses that define elegant living.
              </p>
              <p>
                Our commitment to excellence, attention to detail, and unwavering focus on quality has made us the
                preferred choice for discerning homebuyers seeking plots and villas that reflect their aspirations.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`text-center transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${600 + index * 100}ms` }}
                >
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-gold" />
                  <p className="text-2xl md:text-3xl font-serif text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase font-sans">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
