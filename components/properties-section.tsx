"use client"

import { useEffect, useRef, useState } from "react"
import PropertyCard from "./property-card"

const properties = [
  {
    id: 1,
    title: "JK Emerald Gardens",
    type: "Premium Plots",
    location: "Shamshabad, Hyderabad",
    price: "₹45 Lakhs Onwards",
    size: "200 - 500 Sq. Yards",
    image: "/premium-residential-plots-with-landscaping-and-roa.jpg",
    features: ["DTCP Approved", "Gated Community", "24/7 Security", "Underground Utilities"],
    status: "Ready for Registration",
  },
  {
    id: 2,
    title: "JK Royal Villas",
    type: "Luxury Villas",
    location: "Kollur, Hyderabad",
    price: "₹2.5 Cr Onwards",
    size: "3500 - 5000 Sq. Ft",
    image: "/luxury-modern-villa-with-swimming-pool-and-garden-.jpg",
    features: ["4 BHK", "Private Pool", "Smart Home", "Landscaped Garden"],
    status: "Under Construction",
  },
  {
    id: 3,
    title: "JK Paradise Enclave",
    type: "Villa Plots",
    location: "Mokila, Hyderabad",
    price: "₹35 Lakhs Onwards",
    size: "150 - 400 Sq. Yards",
    image: "/villa-plot-in-gated-township-with-greenery-and-wid.jpg",
    features: ["RERA Approved", "Club House", "Park & Playground", "Wide Roads"],
    status: "New Launch",
  },
  {
    id: 4,
    title: "JK Grand Residency",
    type: "Independent Villas",
    location: "Tellapur, Hyderabad",
    price: "₹1.8 Cr Onwards",
    size: "2800 - 4000 Sq. Ft",
    image: "/independent-villa-with-contemporary-architecture-a.jpg",
    features: ["3 & 4 BHK", "Modular Kitchen", "Home Theatre", "Servant Quarter"],
    status: "Ready to Move",
  },
  {
    id: 5,
    title: "JK Nature Valley",
    type: "Farm Plots",
    location: "Shankarpally, Hyderabad",
    price: "₹80 Lakhs Onwards",
    size: "500 - 1000 Sq. Yards",
    image: "/farm-plot-with-mango-trees-and-natural-landscape-w.jpg",
    features: ["Mango Plantation", "Natural Landscape", "Club Access", "Weekend Home"],
    status: "Selling Fast",
  },
  {
    id: 6,
    title: "JK Elite Heights",
    type: "Duplex Villas",
    location: "Patancheru, Hyderabad",
    price: "₹1.2 Cr Onwards",
    size: "2200 - 3200 Sq. Ft",
    image: "/duplex-villa-with-terrace-garden-and-parking-moder.jpg",
    features: ["3 BHK Duplex", "Terrace Garden", "Covered Parking", "Rain Water Harvesting"],
    status: "New Launch",
  },
]

export default function PropertiesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState("All")
  const sectionRef = useRef<HTMLElement>(null)

  const filters = ["All", "Plots", "Villas"]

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

  const filteredProperties = properties.filter((property) => {
    if (activeFilter === "All") return true
    if (activeFilter === "Plots") return property.type.toLowerCase().includes("plot")
    if (activeFilter === "Villas") return property.type.toLowerCase().includes("villa")
    return true
  })

  return (
    <section id="properties" ref={sectionRef} className="py-24 lg:py-32 bg-champagne">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-sans">Our Properties</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
            Explore <span className="italic text-primary">Premium Estates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-sans leading-relaxed">
            Discover our exclusive collection of plots and villas in Hyderabad&apos;s most sought-after locations
          </p>
        </div>

        {/* Filters */}
        <div
          className={`flex justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 text-sm tracking-wider uppercase font-sans transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-transparent text-foreground border border-border hover:border-primary"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} isVisible={isVisible} delay={index * 150} />
          ))}
        </div>
      </div>
    </section>
  )
}
