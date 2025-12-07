"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Trash2, Mail, Phone, Calendar, Building2, IndianRupee, AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getEnquiries, deleteEnquiry, clearAllEnquiries, type Enquiry } from "@/lib/enquiries"

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const loadEnquiries = () => {
    setIsLoading(true)
    const data = getEnquiries()
    setEnquiries(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
    setIsLoading(false)
  }

  useEffect(() => {
    loadEnquiries()
  }, [])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this enquiry?")) {
      deleteEnquiry(id)
      loadEnquiries()
    }
  }

  const handleClearAll = () => {
    if (confirm("Are you sure you want to delete ALL enquiries? This action cannot be undone.")) {
      clearAllEnquiries()
      loadEnquiries()
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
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
            <div className="hidden sm:block">
              <span className="text-warm-white font-serif text-lg">JK Developers</span>
              <p className="text-gold/80 text-xs tracking-wider uppercase">Admin Panel</p>
            </div>
          </Link>

          <Link href="/">
            <Button
              variant="outline"
              className="border-gold/50 text-gold hover:bg-gold/10 font-sans text-sm bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Website
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-serif text-foreground">Customer Enquiries</h1>
            <p className="text-muted-foreground font-sans text-sm mt-1">Manage and respond to property enquiries</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={loadEnquiries}
              className="border-border font-sans text-sm bg-transparent"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            {enquiries.length > 0 && (
              <Button variant="destructive" onClick={handleClearAll} className="font-sans text-sm">
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Total Enquiries</p>
            <p className="text-2xl font-serif text-foreground mt-1">{enquiries.length}</p>
          </div>
          <div className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">Today</p>
            <p className="text-2xl font-serif text-foreground mt-1">
              {enquiries.filter((e) => new Date(e.createdAt).toDateString() === new Date().toDateString()).length}
            </p>
          </div>
          <div className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">This Week</p>
            <p className="text-2xl font-serif text-foreground mt-1">
              {
                enquiries.filter((e) => {
                  const date = new Date(e.createdAt)
                  const now = new Date()
                  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
                  return date >= weekAgo
                }).length
              }
            </p>
          </div>
          <div className="bg-card border border-border p-4">
            <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider">With EMI Data</p>
            <p className="text-2xl font-serif text-foreground mt-1">{enquiries.filter((e) => e.emiAmount).length}</p>
          </div>
        </div>

        {/* Enquiries List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-pulse text-muted-foreground font-sans">Loading enquiries...</div>
          </div>
        ) : enquiries.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border">
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-serif text-foreground mb-2">No Enquiries Yet</h3>
            <p className="text-muted-foreground font-sans text-sm">
              Enquiries submitted from property pages will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enquiry) => (
              <div key={enquiry.id} className="bg-card border border-border p-6 hover:border-gold/30 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  {/* Customer Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-serif text-foreground">{enquiry.name}</h3>
                      <Badge variant="outline" className="font-sans text-xs">
                        {enquiry.id}
                      </Badge>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="w-4 h-4 text-gold" />
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="text-muted-foreground hover:text-primary font-sans"
                        >
                          {enquiry.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="w-4 h-4 text-gold" />
                        <a href={`tel:${enquiry.phone}`} className="text-muted-foreground hover:text-primary font-sans">
                          {enquiry.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="w-4 h-4 text-gold" />
                        <span className="text-foreground font-sans">{enquiry.propertyTitle}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-gold" />
                        <span className="text-muted-foreground font-sans">{formatDate(enquiry.createdAt)}</span>
                      </div>
                    </div>

                    {enquiry.message && (
                      <div className="bg-champagne/30 p-3 mb-4">
                        <p className="text-xs text-muted-foreground font-sans uppercase tracking-wider mb-1">Message</p>
                        <p className="text-sm text-foreground font-sans">{enquiry.message}</p>
                      </div>
                    )}

                    {/* EMI Details */}
                    {enquiry.emiAmount && (
                      <div className="flex items-center gap-4 p-3 bg-charcoal/5 border border-border">
                        <IndianRupee className="w-5 h-5 text-gold" />
                        <div className="flex-1 grid sm:grid-cols-4 gap-4 text-sm font-sans">
                          <div>
                            <p className="text-xs text-muted-foreground">Monthly EMI</p>
                            <p className="text-foreground font-semibold">
                              ₹{enquiry.emiAmount.toLocaleString("en-IN")}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Loan Amount</p>
                            <p className="text-foreground">₹{((enquiry.loanAmount || 0) / 100000).toFixed(2)}L</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Tenure</p>
                            <p className="text-foreground">{enquiry.tenure} Years</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Interest Rate</p>
                            <p className="text-foreground">{enquiry.interestRate}%</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Link href={`/property/${enquiry.propertyId}`}>
                      <Button variant="outline" size="sm" className="w-full font-sans text-xs bg-transparent">
                        View Property
                      </Button>
                    </Link>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(enquiry.id)}
                      className="font-sans text-xs"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
