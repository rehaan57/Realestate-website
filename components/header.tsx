"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Properties", href: "#properties" },
  { name: "Locations", href: "#locations" },
  { name: "Contact", href: "#contact" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-charcoal/95 backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-6",
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gold/20 border border-gold/40 flex items-center justify-center transition-all duration-300 group-hover:bg-gold/30">
              <span className="text-gold font-serif text-xl font-bold">JK</span>
            </div>
            <div className="hidden sm:block">
              <h1
                className={cn(
                  "text-xl font-serif font-semibold tracking-wide transition-colors duration-300",
                  isScrolled ? "text-warm-white" : "text-warm-white",
                )}
              >
                JK Developers
              </h1>
              <p
                className={cn(
                  "text-xs tracking-[0.3em] uppercase transition-colors duration-300",
                  isScrolled ? "text-gold/80" : "text-gold/90",
                )}
              >
                Luxury Living
              </p>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm tracking-wider uppercase transition-all duration-300 hover:text-gold relative group",
                isScrolled ? "text-warm-white/80" : "text-warm-white/90",
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link
            href="/admin/enquiries"
            className={cn(
              "text-sm tracking-wider uppercase transition-all duration-300 hover:text-gold relative group",
              isScrolled ? "text-warm-white/80" : "text-warm-white/90",
            )}
          >
            Admin
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
        </nav>

        {/* CTA & Mobile Menu */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+919876543210"
            className="hidden md:flex items-center gap-2 text-gold hover:text-gold/80 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm tracking-wide">+91 98765 43210</span>
          </a>
          <Link href="#contact">
            <Button className="hidden sm:flex bg-gold hover:bg-gold/90 text-charcoal font-sans text-sm tracking-wider uppercase px-6">
              Enquire Now
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-warm-white p-2">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-charcoal/98 backdrop-blur-md transition-all duration-500 overflow-hidden",
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col py-6 px-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-warm-white/90 py-4 border-b border-warm-white/10 text-sm tracking-wider uppercase hover:text-gold transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin/enquiries"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-warm-white/90 py-4 border-b border-warm-white/10 text-sm tracking-wider uppercase hover:text-gold transition-colors"
          >
            Admin
          </Link>
          <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
            <Button className="mt-6 bg-gold hover:bg-gold/90 text-charcoal font-sans text-sm tracking-wider uppercase">
              Enquire Now
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
