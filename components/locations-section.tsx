"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const locations = [
  {
    name: "Shamshabad",
    properties: 12,
    image: "/shamshabad-hyderabad-aerial-view-with-airport-and-.jpg",
    highlight: "Near Airport",
  },
  {
    name: "Kollur",
    properties: 8,
    image: "/kollur-hyderabad-residential-area-with-modern-infr.jpg",
    highlight: "IT Corridor",
  },
  {
    name: "Mokila",
    properties: 15,
    image: "/mokila-hyderabad-greenery-and-residential-township.jpg",
    highlight: "Green Living",
  },
  {
    name: "Tellapur",
    properties: 6,
    image: "/tellapur-hyderabad-modern-residential-area.jpg",
    highlight: "Premium Zone",
  },
]

export default function LocationsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="locations" ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-sans">Prime Locations</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Hyderabad&apos;s <span className="italic text-primary">Finest Addresses</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-sans leading-relaxed">
            Strategic locations with excellent connectivity and growth potential
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {locations.map((location, index) => (
            <div
              key={index}
              className={cn(
                "group relative overflow-hidden cursor-pointer transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                hoveredIndex === index ? "lg:col-span-2" : "",
              )}
              style={{
                transitionDelay: `${index * 100}ms`,
                aspectRatio: hoveredIndex === index ? "2/1" : "1/1.2",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={location.image || "/placeholder.svg"}
                alt={location.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-gold text-xs tracking-wider uppercase font-sans mb-2">{location.highlight}</span>
                <h3 className="text-warm-white text-xl lg:text-2xl font-serif mb-2">{location.name}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-warm-white/70">
                    <MapPin className="w-3 h-3" />
                    <span className="text-xs font-sans">{location.properties} Properties</span>
                  </div>
                  <ArrowRight
                    className={cn(
                      "w-5 h-5 text-gold transition-all duration-300",
                      hoveredIndex === index ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0",
                    )}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
