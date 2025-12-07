"use client"

import type React from "react"

import { useState } from "react"
import { Send, User, Mail, Phone, MessageSquare, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { saveEnquiry } from "@/lib/enquiries"

interface EnquiryFormProps {
  propertyId: number
  propertyTitle: string
  emiData?: {
    loanAmount: number
    emi: number
    tenure: number
    interestRate: number
  }
}

export default function EnquiryForm({ propertyId, propertyTitle, emiData }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // Validate form
      if (!formData.name || !formData.email || !formData.phone) {
        throw new Error("Please fill in all required fields")
      }

      // Save enquiry to localStorage
      saveEnquiry({
        propertyId,
        propertyTitle,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        loanAmount: emiData?.loanAmount,
        emiAmount: emiData?.emi,
        tenure: emiData?.tenure,
        interestRate: emiData?.interestRate,
      })

      setIsSuccess(true)
      setFormData({ name: "", email: "", phone: "", message: "" })

      // Reset success state after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="bg-card border border-border p-6 lg:p-8">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-serif text-foreground mb-2">Thank You!</h3>
          <p className="text-muted-foreground font-sans text-sm">
            Your enquiry has been submitted successfully. Our team will contact you shortly.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card border border-border p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold/20 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-gold" />
        </div>
        <div>
          <h3 className="text-lg font-serif text-foreground">Enquire Now</h3>
          <p className="text-xs text-muted-foreground font-sans">Get detailed information about this property</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Your Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="pl-10 bg-background border-border focus:border-gold font-sans"
            required
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="pl-10 bg-background border-border focus:border-gold font-sans"
            required
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="tel"
            placeholder="Phone Number *"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="pl-10 bg-background border-border focus:border-gold font-sans"
            required
          />
        </div>

        {/* Message */}
        <Textarea
          placeholder="Your Message (Optional)"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="bg-background border-border focus:border-gold font-sans min-h-[100px] resize-none"
        />

        {/* EMI Info */}
        {emiData && emiData.loanAmount > 0 && (
          <div className="bg-champagne/50 p-4 text-sm font-sans">
            <p className="text-muted-foreground mb-1">Your calculated EMI:</p>
            <p className="text-primary font-semibold">₹{emiData.emi.toLocaleString("en-IN")}/month</p>
            <p className="text-xs text-muted-foreground mt-1">
              Loan: ₹{(emiData.loanAmount / 100000).toFixed(2)}L | {emiData.tenure} Years @ {emiData.interestRate}%
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm font-sans">{error}</p>}

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gold hover:bg-gold/90 text-charcoal font-sans tracking-wider uppercase"
        >
          {isSubmitting ? (
            "Submitting..."
          ) : (
            <>
              Submit Enquiry
              <Send className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center font-sans">
          By submitting, you agree to our privacy policy and terms of service.
        </p>
      </form>
    </div>
  )
}
