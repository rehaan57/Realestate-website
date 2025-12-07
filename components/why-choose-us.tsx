"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Clock, Gem, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "Trusted Legacy",
    description:
      "25+ years of delivering exceptional real estate projects with complete transparency and legal compliance.",
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "100% track record of on-time project completion, ensuring your investment is secure and predictable.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description:
      "Uncompromising standards in construction quality, materials, and finishing that stand the test of time.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description: "Dedicated relationship managers and after-sales support to ensure your complete satisfaction.",
  },
]

export default function WhyChooseUs() {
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
    <section ref={sectionRef} className="py-24 lg:py-32 bg-charcoal relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-sans">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-warm-white mb-6">
            The JK <span className="italic text-gold">Advantage</span>
          </h2>
          <p className="text-warm-white/60 max-w-2xl mx-auto font-sans leading-relaxed">
            Experience the difference of working with a developer who prioritizes your dreams
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`group text-center p-8 border border-warm-white/10 bg-warm-white/5 backdrop-blur-sm hover:border-gold/50 hover:bg-gold/5 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center group-hover:border-gold/60 transition-colors duration-300">
                <reason.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="text-warm-white text-xl font-serif mb-4">{reason.title}</h3>
              <p className="text-warm-white/60 text-sm font-sans leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
