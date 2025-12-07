"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  Maximize,
  Building2,
  Calendar,
  Shield,
  Check,
  Phone,
  Share2,
  Heart,
  Bed,
  Bath,
  Compass,
  Layers,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getPropertyById, type Property } from "@/lib/properties-data"
import PropertyGallery from "@/components/property-gallery"
import EMICalculator from "@/components/emi-calculator"
import EnquiryForm from "@/components/enquiry-form"

export default function PropertyDetailPage() {
  const params = useParams()
  const [property, setProperty] = useState<Property | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [emiData, setEmiData] = useState<
    | {
        loanAmount: number
        emi: number
        tenure: number
        interestRate: number
      }
    | undefined
  >()
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    const id = Number.parseInt(params.id as string)
    const found = getPropertyById(id)
    setProperty(found || null)
    setIsLoading(false)
  }, [params.id])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground font-sans">Loading property details...</div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
        <h1 className="text-2xl font-serif text-foreground mb-4">Property Not Found</h1>
        <p className="text-muted-foreground mb-6 font-sans">The property you're looking for doesn't exist.</p>
        <Link href="/#properties">
          <Button className="bg-gold hover:bg-gold/90 text-charcoal">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Button>
        </Link>
      </div>
    )
  }

  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`
    } else {
      return `₹${(price / 100000).toFixed(2)} Lakhs`
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-charcoal py-4 sticky top-0 z-40">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold/20 border border-gold/40 flex items-center justify-center">
              <span className="text-gold font-serif text-lg font-bold">JK</span>
            </div>
            <span className="text-warm-white font-serif text-lg hidden sm:block">JK Developers</span>
          </Link>

          <div className="flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="hidden md:flex items-center gap-2 text-gold hover:text-gold/80 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-sans">+91 98765 43210</span>
            </a>
            <Link href="/#properties">
              <Button
                variant="outline"
                className="border-gold/50 text-gold hover:bg-gold/10 font-sans text-sm bg-transparent"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                All Properties
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-champagne/50 py-3 border-b border-border">
        <div className="container mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm font-sans">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/#properties" className="text-muted-foreground hover:text-primary transition-colors">
              Properties
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{property.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Header */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Badge className="bg-gold text-charcoal font-sans text-xs tracking-wider uppercase">
                    {property.status}
                  </Badge>
                  <Badge variant="outline" className="border-border font-sans text-xs">
                    {property.type}
                  </Badge>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground mb-2">{property.title}</h1>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span className="font-sans">{property.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-border bg-transparent"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <Button variant="outline" size="icon" className="border-border bg-transparent">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Price Banner */}
            <div className="bg-charcoal p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-gold text-xs tracking-wider uppercase mb-1 font-sans">Starting Price</p>
                <p className="text-2xl lg:text-3xl font-serif text-warm-white">{property.price}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Maximize className="w-5 h-5 text-gold" />
                  <div>
                    <p className="text-xs text-warm-white/60 font-sans">Size</p>
                    <p className="text-sm text-warm-white font-sans">{property.size}</p>
                  </div>
                </div>
                {property.specifications.reraId && (
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-gold" />
                    <div>
                      <p className="text-xs text-warm-white/60 font-sans">RERA ID</p>
                      <p className="text-sm text-warm-white font-sans">{property.specifications.reraId}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Gallery */}
            <PropertyGallery images={property.gallery} title={property.title} />

            {/* Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full grid grid-cols-4 bg-champagne/50 p-1 h-auto">
                <TabsTrigger value="overview" className="font-sans text-xs sm:text-sm py-2">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="amenities" className="font-sans text-xs sm:text-sm py-2">
                  Amenities
                </TabsTrigger>
                <TabsTrigger value="specs" className="font-sans text-xs sm:text-sm py-2">
                  Specifications
                </TabsTrigger>
                <TabsTrigger value="location" className="font-sans text-xs sm:text-sm py-2">
                  Location
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6">
                <div className="prose prose-neutral max-w-none">
                  <p className="text-muted-foreground font-sans leading-relaxed">{property.description}</p>
                </div>

                {/* Key Features */}
                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-champagne/30">
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-sm font-sans text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="amenities" className="mt-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-champagne/30">
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-sm font-sans text-foreground">{amenity}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="specs" className="mt-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {property.specifications.plotArea && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Layers className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Plot Area</p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.plotArea}</p>
                      </div>
                    </div>
                  )}
                  {property.specifications.builtUpArea && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Building2 className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">
                          Built-up Area
                        </p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.builtUpArea}</p>
                      </div>
                    </div>
                  )}
                  {property.specifications.bedrooms && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Bed className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Bedrooms</p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.bedrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.specifications.bathrooms && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Bath className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Bathrooms</p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.bathrooms}</p>
                      </div>
                    </div>
                  )}
                  {property.specifications.facing && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Compass className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Facing</p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.facing}</p>
                      </div>
                    </div>
                  )}
                  {property.specifications.possession && (
                    <div className="flex items-center gap-4 p-4 bg-champagne/30">
                      <Calendar className="w-6 h-6 text-gold" />
                      <div>
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Possession</p>
                        <p className="text-sm font-sans text-foreground">{property.specifications.possession}</p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="location" className="mt-6">
                <div className="space-y-6">
                  <div className="p-4 bg-champagne/30">
                    <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-2">Address</p>
                    <p className="text-sm font-sans text-foreground">{property.locationDetails.address}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-sans font-semibold text-foreground mb-3 uppercase tracking-wider">
                      Nearby Places
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {property.locationDetails.nearbyPlaces.map((place, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-champagne/30">
                          <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                          <span className="text-sm font-sans text-foreground">{place}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="aspect-video bg-champagne/30 flex items-center justify-center border border-border">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-gold mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground font-sans">Interactive map coming soon</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - EMI Calculator & Enquiry Form */}
          <div className="space-y-6">
            <div className="sticky top-20">
              <EMICalculator
                propertyPrice={property.priceValue}
                propertyTitle={property.title}
                onEMICalculated={setEmiData}
              />

              <div className="mt-6">
                <EnquiryForm propertyId={property.id} propertyTitle={property.title} emiData={emiData} />
              </div>

              {/* Quick Contact */}
              <div className="mt-6 bg-gold p-6 text-center">
                <p className="text-charcoal font-sans text-sm mb-2">Need Help? Call Us</p>
                <a href="tel:+919876543210" className="text-charcoal text-xl font-serif font-semibold hover:underline">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-charcoal py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-warm-white/60 text-sm font-sans">© 2025 JK Developers. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
