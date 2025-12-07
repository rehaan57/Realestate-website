import type React from "react"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import QRCodeWidget from "@/components/qr-code-widget"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "JK Developers | Luxury Plots & Villas in Hyderabad",
  description:
    "Discover premium plots and luxury villas in Hyderabad. JK Developers - Crafting extraordinary living spaces with unmatched elegance and sophistication.",
  keywords: "luxury villas hyderabad, premium plots hyderabad, real estate hyderabad, JK Developers",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-dark-32x32.jpg", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-icon.jpg",
  },
}

export const viewport: Viewport = {
  themeColor: "#2d2620",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-serif antialiased`}>
        {children}
        <QRCodeWidget />
        <Analytics />
      </body>
    </html>
  )
}
