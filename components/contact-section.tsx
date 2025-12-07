"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, Mail, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 bg-champagne">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-sans">Get In Touch</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-6">
              Let&apos;s Start Your
              <br />
              <span className="italic text-primary">Journey Home</span>
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed mb-10">
              Ready to explore our premium properties? Our expert team is here to guide you through every step of your
              real estate journey.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-foreground font-serif mb-1">Call Us</p>
                  <a
                    href="tel:+919876543210"
                    className="text-muted-foreground font-sans hover:text-gold transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-foreground font-serif mb-1">Email Us</p>
                  <a
                    href="mailto:info@jkdevelopers.com"
                    className="text-muted-foreground font-sans hover:text-gold transition-colors"
                  >
                    info@jkdevelopers.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-foreground font-serif mb-1">Visit Us</p>
                  <p className="text-muted-foreground font-sans">
                    Plot No. 42, Road No. 12
                    <br />
                    Banjara Hills, Hyderabad - 500034
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="bg-card p-8 lg:p-10 border border-border">
              <h3 className="text-2xl font-serif text-foreground mb-2">Schedule a Site Visit</h3>
              <p className="text-muted-foreground text-sm font-sans mb-8">
                Fill in your details and we&apos;ll get back to you within 24 hours
              </p>

              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                      First Name
                    </label>
                    <Input placeholder="John" className="border-border bg-transparent focus:border-gold font-sans" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                      Last Name
                    </label>
                    <Input placeholder="Doe" className="border-border bg-transparent focus:border-gold font-sans" />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    className="border-border bg-transparent focus:border-gold font-sans"
                  />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="border-border bg-transparent focus:border-gold font-sans"
                  />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                    Interested In
                  </label>
                  <select className="w-full h-10 px-3 border border-border bg-transparent text-foreground font-sans text-sm focus:border-gold focus:outline-none">
                    <option value="">Select Property Type</option>
                    <option value="plots">Premium Plots</option>
                    <option value="villas">Luxury Villas</option>
                    <option value="farm">Farm Plots</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground tracking-wider uppercase font-sans mb-2 block">
                    Message (Optional)
                  </label>
                  <Textarea
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    className="border-border bg-transparent focus:border-gold font-sans resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans text-sm tracking-wider uppercase py-6 group"
                >
                  Submit Enquiry
                  <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
