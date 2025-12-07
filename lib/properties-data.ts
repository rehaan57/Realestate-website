export interface Property {
  id: number
  title: string
  type: string
  location: string
  price: string
  priceValue: number // numeric price for EMI calculation
  size: string
  image: string
  features: string[]
  status: string
  description: string
  amenities: string[]
  specifications: {
    plotArea?: string
    builtUpArea?: string
    bedrooms?: string
    bathrooms?: string
    facing?: string
    floors?: string
    possession?: string
    reraId?: string
  }
  gallery: string[]
  locationDetails: {
    address: string
    nearbyPlaces: string[]
    coordinates?: { lat: number; lng: number }
  }
}

export const properties: Property[] = [
  {
    id: 1,
    title: "JK Emerald Gardens",
    type: "Premium Plots",
    location: "Shamshabad, Hyderabad",
    price: "₹45 Lakhs Onwards",
    priceValue: 4500000,
    size: "200 - 500 Sq. Yards",
    image: "/premium-residential-plots-with-landscaping-and-roa.jpg",
    features: ["DTCP Approved", "Gated Community", "24/7 Security", "Underground Utilities"],
    status: "Ready for Registration",
    description:
      "JK Emerald Gardens offers premium residential plots in the rapidly developing Shamshabad area, just minutes from the Rajiv Gandhi International Airport. These DTCP-approved plots come with world-class infrastructure and are perfect for building your dream home.",
    amenities: [
      "Clubhouse",
      "Swimming Pool",
      "Jogging Track",
      "Children's Play Area",
      "Landscaped Gardens",
      "24/7 Security",
      "CCTV Surveillance",
      "Power Backup",
      "Water Supply",
      "Sewage Treatment Plant",
    ],
    specifications: {
      plotArea: "200 - 500 Sq. Yards",
      facing: "East, North, West Available",
      possession: "Immediate",
      reraId: "P02400003456",
    },
    gallery: [
      "/aerial-view-of-residential-plots-layout.jpg",
      "/gated-community-entrance-with-security.jpg",
      "/landscaped-garden-in-residential-plot.jpg",
      "/wide-roads-in-residential-township.jpg",
    ],
    locationDetails: {
      address: "Survey No. 123, Shamshabad, Rangareddy District, Hyderabad - 501218",
      nearbyPlaces: [
        "5 km from RGI Airport",
        "10 km from ORR Exit",
        "3 km from Upcoming Metro Station",
        "2 km from International School",
        "5 km from Multi-specialty Hospital",
      ],
    },
  },
  {
    id: 2,
    title: "JK Royal Villas",
    type: "Luxury Villas",
    location: "Kollur, Hyderabad",
    price: "₹2.5 Cr Onwards",
    priceValue: 25000000,
    size: "3500 - 5000 Sq. Ft",
    image: "/luxury-modern-villa-with-swimming-pool-and-garden.jpg",
    features: ["4 BHK", "Private Pool", "Smart Home", "Landscaped Garden"],
    status: "Under Construction",
    description:
      "Experience unparalleled luxury at JK Royal Villas in Kollur. These magnificent 4 BHK villas feature private pools, smart home automation, and breathtaking views. Perfect for families seeking the ultimate in comfort and sophistication.",
    amenities: [
      "Private Swimming Pool",
      "Smart Home Automation",
      "Home Theatre Room",
      "Modular Kitchen",
      "Servant Quarters",
      "Garden Area",
      "Double Height Living Room",
      "Italian Marble Flooring",
      "VRV Air Conditioning",
      "Car Parking for 3 Cars",
    ],
    specifications: {
      builtUpArea: "3500 - 5000 Sq. Ft",
      plotArea: "400 - 600 Sq. Yards",
      bedrooms: "4 BHK",
      bathrooms: "5 Bathrooms",
      facing: "East Facing",
      floors: "G + 2",
      possession: "December 2025",
      reraId: "P02400004567",
    },
    gallery: [
      "/luxury-villa-living-room-with-high-ceiling.jpg",
      "/modern-kitchen-with-island-counter.jpg",
      "/master-bedroom-with-attached-bathroom.jpg",
      "/private-swimming-pool-in-villa-backyard.jpg",
    ],
    locationDetails: {
      address: "JK Royal Villas, Kollur Village, Medchal District, Hyderabad - 502300",
      nearbyPlaces: [
        "2 km from Financial District",
        "5 km from IKEA",
        "3 km from International School",
        "10 km from Hi-Tech City",
        "Near ORR Junction",
      ],
    },
  },
  {
    id: 3,
    title: "JK Paradise Enclave",
    type: "Villa Plots",
    location: "Mokila, Hyderabad",
    price: "₹35 Lakhs Onwards",
    priceValue: 3500000,
    size: "150 - 400 Sq. Yards",
    image: "/villa-plot-in-gated-township-with-greenery-and-wid.jpg",
    features: ["RERA Approved", "Club House", "Park & Playground", "Wide Roads"],
    status: "New Launch",
    description:
      "JK Paradise Enclave brings you RERA-approved villa plots in the serene locality of Mokila. With excellent connectivity to the IT corridor and surrounded by nature, this is your opportunity to invest in Hyderabad's most promising location.",
    amenities: [
      "Grand Clubhouse",
      "Swimming Pool",
      "Tennis Court",
      "Basketball Court",
      "Amphitheatre",
      "Senior Citizen Area",
      "Yoga Deck",
      "Cycling Track",
      "Shopping Complex",
      "Medical Center",
    ],
    specifications: {
      plotArea: "150 - 400 Sq. Yards",
      facing: "All Directions Available",
      possession: "6 Months",
      reraId: "P02400005678",
    },
    gallery: [
      "/township-entrance-with-grand-gate.jpg",
      "/clubhouse-with-modern-architecture.jpg",
      "/park-with-walking-paths.jpg",
      "/street-view-of-residential-plots.jpg",
    ],
    locationDetails: {
      address: "Survey No. 456, Mokila Village, Rangareddy District, Hyderabad - 502032",
      nearbyPlaces: [
        "8 km from Gachibowli",
        "5 km from Nanakramguda",
        "2 km from Outer Ring Road",
        "Near Upcoming IT SEZ",
        "Close to ISB",
      ],
    },
  },
  {
    id: 4,
    title: "JK Grand Residency",
    type: "Independent Villas",
    location: "Tellapur, Hyderabad",
    price: "₹1.8 Cr Onwards",
    priceValue: 18000000,
    size: "2800 - 4000 Sq. Ft",
    image: "/independent-villa-with-contemporary-architecture-a.jpg",
    features: ["3 & 4 BHK", "Modular Kitchen", "Home Theatre", "Servant Quarter"],
    status: "Ready to Move",
    description:
      "Move into your dream home at JK Grand Residency, Tellapur. These ready-to-move independent villas offer contemporary architecture, premium finishes, and all modern amenities for a comfortable lifestyle.",
    amenities: [
      "Modular Kitchen",
      "Home Theatre Setup",
      "Servant Quarter",
      "Study Room",
      "Pooja Room",
      "Utility Area",
      "Covered Car Parking",
      "Terrace Garden",
      "Rain Water Harvesting",
      "Solar Water Heater",
    ],
    specifications: {
      builtUpArea: "2800 - 4000 Sq. Ft",
      plotArea: "250 - 350 Sq. Yards",
      bedrooms: "3 & 4 BHK",
      bathrooms: "4 Bathrooms",
      facing: "North & East Facing",
      floors: "G + 1",
      possession: "Immediate",
      reraId: "P02400006789",
    },
    gallery: [
      "/contemporary-villa-exterior.jpg",
      "/spacious-living-dining-area.jpg",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    locationDetails: {
      address: "JK Grand Residency, Tellapur, Sangareddy District, Hyderabad - 502032",
      nearbyPlaces: [
        "3 km from Financial District",
        "5 km from Wipro Circle",
        "Near Phoenix Mall",
        "2 km from International Schools",
        "Close to ORR",
      ],
    },
  },
  {
    id: 5,
    title: "JK Nature Valley",
    type: "Farm Plots",
    location: "Shankarpally, Hyderabad",
    price: "₹80 Lakhs Onwards",
    priceValue: 8000000,
    size: "500 - 1000 Sq. Yards",
    image: "/placeholder.svg?height=600&width=800",
    features: ["Mango Plantation", "Natural Landscape", "Club Access", "Weekend Home"],
    status: "Selling Fast",
    description:
      "Escape to nature at JK Nature Valley. These exclusive farm plots in Shankarpally come with existing mango plantations and are perfect for building your weekend retreat or farmhouse. Experience tranquility while staying connected to the city.",
    amenities: [
      "Existing Mango Plantation",
      "Natural Water Bodies",
      "Exclusive Club Membership",
      "Horse Riding Track",
      "Organic Farming Support",
      "Caretaker Services",
      "Bore Well",
      "Compound Wall",
      "Internal Roads",
      "Common Landscape Areas",
    ],
    specifications: {
      plotArea: "500 - 1000 Sq. Yards",
      facing: "Valley Facing Available",
      possession: "Immediate",
      reraId: "P02400007890",
    },
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    locationDetails: {
      address: "Survey No. 789, Shankarpally Mandal, Rangareddy District, Hyderabad - 501203",
      nearbyPlaces: [
        "30 km from Hi-Tech City",
        "Near ORR Exit 14",
        "5 km from Shankarpally Town",
        "Scenic Hill Views",
        "10 km from Chevella",
      ],
    },
  },
  {
    id: 6,
    title: "JK Elite Heights",
    type: "Duplex Villas",
    location: "Patancheru, Hyderabad",
    price: "₹1.2 Cr Onwards",
    priceValue: 12000000,
    size: "2200 - 3200 Sq. Ft",
    image: "/placeholder.svg?height=600&width=800",
    features: ["3 BHK Duplex", "Terrace Garden", "Covered Parking", "Rain Water Harvesting"],
    status: "New Launch",
    description:
      "Introducing JK Elite Heights - exclusive duplex villas in the emerging Patancheru corridor. These thoughtfully designed homes offer the perfect blend of space, style, and sustainability with modern amenities.",
    amenities: [
      "Terrace Garden",
      "Double Height Foyer",
      "Store Room",
      "Powder Room",
      "Covered Car Parking",
      "Rain Water Harvesting",
      "Solar Panels",
      "Video Door Phone",
      "Intercom Facility",
      "Fire Safety Systems",
    ],
    specifications: {
      builtUpArea: "2200 - 3200 Sq. Ft",
      plotArea: "200 - 280 Sq. Yards",
      bedrooms: "3 BHK Duplex",
      bathrooms: "3.5 Bathrooms",
      facing: "East & North Facing",
      floors: "G + 1 Duplex",
      possession: "March 2025",
      reraId: "P02400008901",
    },
    gallery: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    locationDetails: {
      address: "JK Elite Heights, Patancheru, Sangareddy District, Hyderabad - 502319",
      nearbyPlaces: [
        "Near IIT Hyderabad",
        "5 km from ORR",
        "Close to Pharma City",
        "10 km from Financial District",
        "Near Upcoming Metro",
      ],
    },
  },
]

export function getPropertyById(id: number): Property | undefined {
  return properties.find((p) => p.id === id)
}

export function getPropertyBySlug(slug: string): Property | undefined {
  const id = Number.parseInt(slug)
  return getPropertyById(id)
}
