"use client"

import { useState, useEffect, useRef } from "react"
import { X, QrCode } from "lucide-react"
import QRCodeLib from "qrcode"

export default function QRCodeWidget() {
  const [isExpanded, setIsExpanded] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const websiteUrl = "https://v0-jkdevelopers.vercel.app/"

  useEffect(() => {
    if (isExpanded && canvasRef.current) {
      QRCodeLib.toCanvas(canvasRef.current, websiteUrl, {
        width: 180,
        margin: 2,
        color: {
          dark: "#2d2620",
          light: "#ffffff",
        },
        errorCorrectionLevel: "H",
      })
    }
  }, [isExpanded])

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded QR Code Modal */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 bg-card border border-primary/20 rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Close button */}
          <button
            onClick={() => setIsExpanded(false)}
            className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-1 hover:bg-primary/80 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-center text-sm text-muted-foreground mb-4 font-sans">Scan to visit our website</p>

          {/* QR Code with Scanner Frame */}
          <div className="relative w-52 h-52 mx-auto">
            {/* Scanner corner brackets */}
            <div className="absolute top-0 left-0 w-6 h-6 border-l-3 border-t-3 border-primary rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-6 h-6 border-r-3 border-t-3 border-primary rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-l-3 border-b-3 border-primary rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-r-3 border-b-3 border-primary rounded-br-lg" />

            {/* QR Code Container */}
            <div className="absolute inset-2 bg-white rounded-lg flex items-center justify-center overflow-hidden">
              {/* Real QR Code Canvas */}
              <canvas ref={canvasRef} className="w-[180px] h-[180px]" />

              {/* JK Logo Overlay in Center */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-white p-1 rounded-lg shadow-sm">
                  <div className="bg-[#2d2620] rounded-md px-2 py-1">
                    <span className="text-[#c9a86c] font-serif font-bold text-lg tracking-wide">JK</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scanning animation line */}
            <div className="absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
          </div>

          <p className="text-center text-xs text-primary mt-4 font-semibold">JK DEVELOPERS</p>
          <p className="text-center text-[10px] text-muted-foreground mt-1">Scan with your phone camera</p>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group relative bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      >
        <QrCode className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-card text-foreground text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border border-primary/20">
          Scan QR Code
        </span>
      </button>
    </div>
  )
}
