export interface Enquiry {
  id: string
  propertyId: number
  propertyTitle: string
  name: string
  email: string
  phone: string
  message: string
  loanAmount?: number
  emiAmount?: number
  tenure?: number
  interestRate?: number
  createdAt: string
}

const STORAGE_KEY = "jk_developers_enquiries"

export function saveEnquiry(enquiry: Omit<Enquiry, "id" | "createdAt">): Enquiry {
  const enquiries = getEnquiries()
  const newEnquiry: Enquiry = {
    ...enquiry,
    id: `ENQ-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  enquiries.push(newEnquiry)

  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries))
  }

  return newEnquiry
}

export function getEnquiries(): Enquiry[] {
  if (typeof window === "undefined") return []

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return []

  try {
    return JSON.parse(stored)
  } catch {
    return []
  }
}

export function deleteEnquiry(id: string): void {
  const enquiries = getEnquiries().filter((e) => e.id !== id)
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(enquiries))
  }
}

export function clearAllEnquiries(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY)
  }
}
