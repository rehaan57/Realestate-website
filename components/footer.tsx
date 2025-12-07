import Link from "next/link"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"

const quickLinks = [
  { name: "About Us", href: "#about" },
  { name: "Properties", href: "#properties" },
  { name: "Locations", href: "#locations" },
  { name: "Contact", href: "#contact" },
]

const propertyTypes = [
  { name: "Premium Plots", href: "#" },
  { name: "Luxury Villas", href: "#" },
  { name: "Farm Plots", href: "#" },
  { name: "Duplex Villas", href: "#" },
]

const locations = [
  { name: "Shamshabad", href: "#" },
  { name: "Kollur", href: "#" },
  { name: "Mokila", href: "#" },
  { name: "Tellapur", href: "#" },
]

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Youtube, href: "#" },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-20 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold/20 border border-gold/40 flex items-center justify-center">
                <span className="text-gold font-serif text-xl font-bold">JK</span>
              </div>
              <div>
                <h4 className="text-warm-white text-lg font-serif">JK Developers</h4>
                <p className="text-gold/80 text-xs tracking-[0.2em] uppercase">Luxury Living</p>
              </div>
            </div>
            <p className="text-warm-white/60 text-sm font-sans leading-relaxed mb-6">
              Crafting extraordinary living spaces in Hyderabad for over 25 years. Your dream home awaits.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 border border-warm-white/20 flex items-center justify-center hover:border-gold hover:bg-gold/10 transition-all"
                >
                  <social.icon className="w-4 h-4 text-warm-white/60 hover:text-gold" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-warm-white font-serif text-lg mb-6">Quick Links</h5>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-warm-white/60 text-sm font-sans hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h5 className="text-warm-white font-serif text-lg mb-6">Property Types</h5>
            <ul className="space-y-3">
              {propertyTypes.map((type) => (
                <li key={type.name}>
                  <Link
                    href={type.href}
                    className="text-warm-white/60 text-sm font-sans hover:text-gold transition-colors"
                  >
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h5 className="text-warm-white font-serif text-lg mb-6">Locations</h5>
            <ul className="space-y-3">
              {locations.map((location) => (
                <li key={location.name}>
                  <Link
                    href={location.href}
                    className="text-warm-white/60 text-sm font-sans hover:text-gold transition-colors"
                  >
                    {location.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-warm-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-warm-white/40 text-xs font-sans">© 2025 JK Developers. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-warm-white/40 text-xs font-sans hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-warm-white/40 text-xs font-sans hover:text-gold transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-warm-white/40 text-xs font-sans hover:text-gold transition-colors">
                RERA Compliance
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
