"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Maximize, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Property {
  id: number
  title: string
  type: string
  location: string
  price: string
  size: string
  image: string
  features: string[]
  status: string
}

interface PropertyCardProps {
  property: Property
  isVisible: boolean
  delay: number
}

export default function PropertyCard({ property, isVisible, delay }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "group relative bg-card overflow-hidden cursor-pointer transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
      )}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={property.image || "/placeholder.svg"}
          alt={property.title}
          className={cn(
            "w-full h-full object-cover transition-all duration-700",
            isHovered ? "scale-110" : "scale-100",
          )}
        />

        {/* Overlay */}
        <div
          className={cn(
            "absolute inset-0 bg-charcoal/60 transition-all duration-500",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        />

        {/* Status Badge */}
        <Badge
          className={cn(
            "absolute top-4 left-4 bg-gold text-charcoal font-sans text-xs tracking-wider uppercase transition-all duration-300",
            isHovered ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-90",
          )}
        >
          {property.status}
        </Badge>

        {/* Hover Content */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col justify-center items-center p-6 transition-all duration-500",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          <h3 className="text-warm-white text-2xl font-serif text-center mb-4">{property.title}</h3>
          <p className="text-gold text-sm tracking-wider uppercase font-sans mb-6">{property.type}</p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
            {property.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-warm-white/90">
                <Check className="w-3 h-3 text-gold" />
                <span className="text-xs font-sans">{feature}</span>
              </div>
            ))}
          </div>

          <Link href={`/property/${property.id}`}>
            <Button
              size="sm"
              className="bg-gold hover:bg-gold/90 text-charcoal font-sans text-xs tracking-wider uppercase group/btn"
            >
              View Details
              <ArrowRight className="w-3 h-3 ml-2 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Card Content */}
      <div className={cn("p-6 transition-all duration-500", isHovered ? "bg-charcoal" : "bg-card")}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <h4
              className={cn(
                "text-lg font-serif mb-1 transition-colors duration-300",
                isHovered ? "text-warm-white" : "text-foreground",
              )}
            >
              {property.title}
            </h4>
            <div className="flex items-center gap-1">
              <MapPin
                className={cn(
                  "w-3 h-3 transition-colors duration-300",
                  isHovered ? "text-gold" : "text-muted-foreground",
                )}
              />
              <span
                className={cn(
                  "text-xs font-sans transition-colors duration-300",
                  isHovered ? "text-warm-white/70" : "text-muted-foreground",
                )}
              >
                {property.location}
              </span>
            </div>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-sans text-xs transition-colors duration-300",
              isHovered ? "border-gold/50 text-gold" : "border-border text-muted-foreground",
            )}
          >
            {property.type}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div>
            <p
              className={cn(
                "text-xl font-serif transition-colors duration-300",
                isHovered ? "text-gold" : "text-primary",
              )}
            >
              {property.price}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <Maximize
              className={cn(
                "w-4 h-4 transition-colors duration-300",
                isHovered ? "text-warm-white/60" : "text-muted-foreground",
              )}
            />
            <span
              className={cn(
                "text-xs font-sans transition-colors duration-300",
                isHovered ? "text-warm-white/60" : "text-muted-foreground",
              )}
            >
              {property.size}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
