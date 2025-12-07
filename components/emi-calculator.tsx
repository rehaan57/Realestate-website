"use client"

import { useState, useEffect } from "react"
import { Calculator, IndianRupee, Percent, Calendar } from "lucide-react"
import { Slider } from "@/components/ui/slider"

interface EMICalculatorProps {
  propertyPrice: number
  propertyTitle: string
  onEMICalculated?: (data: { loanAmount: number; emi: number; tenure: number; interestRate: number }) => void
}

export default function EMICalculator({ propertyPrice, propertyTitle, onEMICalculated }: EMICalculatorProps) {
  const [loanAmount, setLoanAmount] = useState(Math.round(propertyPrice * 0.8))
  const [interestRate, setInterestRate] = useState(8.5)
  const [tenure, setTenure] = useState(20)
  const [emi, setEmi] = useState(0)
  const [totalAmount, setTotalAmount] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)

  const maxLoan = propertyPrice
  const minLoan = Math.round(propertyPrice * 0.1)

  useEffect(() => {
    calculateEMI()
  }, [loanAmount, interestRate, tenure])

  const calculateEMI = () => {
    const principal = loanAmount
    const monthlyRate = interestRate / 12 / 100
    const numberOfPayments = tenure * 12

    if (monthlyRate === 0) {
      const monthlyEMI = principal / numberOfPayments
      setEmi(Math.round(monthlyEMI))
      setTotalAmount(principal)
      setTotalInterest(0)
    } else {
      const emiValue =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

      const totalPayment = emiValue * numberOfPayments
      const interestPayment = totalPayment - principal

      setEmi(Math.round(emiValue))
      setTotalAmount(Math.round(totalPayment))
      setTotalInterest(Math.round(interestPayment))
    }

    onEMICalculated?.({
      loanAmount,
      emi: Math.round(emi),
      tenure,
      interestRate,
    })
  }

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`
    } else {
      return `₹${amount.toLocaleString("en-IN")}`
    }
  }

  const principalPercentage = (loanAmount / totalAmount) * 100 || 0
  const interestPercentage = 100 - principalPercentage

  return (
    <div className="bg-card border border-border p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold/20 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-gold" />
        </div>
        <div>
          <h3 className="text-lg font-serif text-foreground">EMI Calculator</h3>
          <p className="text-xs text-muted-foreground font-sans">Calculate your monthly payments</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Loan Amount */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-sans text-foreground flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-gold" />
              Loan Amount
            </label>
            <span className="text-sm font-semibold text-primary font-sans">{formatCurrency(loanAmount)}</span>
          </div>
          <Slider
            value={[loanAmount]}
            onValueChange={(value) => setLoanAmount(value[0])}
            min={minLoan}
            max={maxLoan}
            step={100000}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-sans">
            <span>{formatCurrency(minLoan)}</span>
            <span>{formatCurrency(maxLoan)}</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-sans text-foreground flex items-center gap-2">
              <Percent className="w-4 h-4 text-gold" />
              Interest Rate (p.a.)
            </label>
            <span className="text-sm font-semibold text-primary font-sans">{interestRate}%</span>
          </div>
          <Slider
            value={[interestRate]}
            onValueChange={(value) => setInterestRate(value[0])}
            min={6}
            max={15}
            step={0.1}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-sans">
            <span>6%</span>
            <span>15%</span>
          </div>
        </div>

        {/* Tenure */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-sm font-sans text-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gold" />
              Loan Tenure
            </label>
            <span className="text-sm font-semibold text-primary font-sans">{tenure} Years</span>
          </div>
          <Slider
            value={[tenure]}
            onValueChange={(value) => setTenure(value[0])}
            min={1}
            max={30}
            step={1}
            className="py-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground font-sans">
            <span>1 Year</span>
            <span>30 Years</span>
          </div>
        </div>

        {/* EMI Result */}
        <div className="bg-charcoal p-6 mt-6">
          <p className="text-gold text-xs tracking-wider uppercase mb-2 font-sans">Your Monthly EMI</p>
          <p className="text-3xl lg:text-4xl font-serif text-warm-white mb-4">₹{emi.toLocaleString("en-IN")}</p>

          {/* Breakdown */}
          <div className="space-y-3 pt-4 border-t border-warm-white/10">
            <div className="flex justify-between text-sm font-sans">
              <span className="text-warm-white/70">Principal Amount</span>
              <span className="text-warm-white">{formatCurrency(loanAmount)}</span>
            </div>
            <div className="flex justify-between text-sm font-sans">
              <span className="text-warm-white/70">Total Interest</span>
              <span className="text-warm-white">{formatCurrency(totalInterest)}</span>
            </div>
            <div className="flex justify-between text-sm font-sans pt-2 border-t border-warm-white/10">
              <span className="text-warm-white/70">Total Amount Payable</span>
              <span className="text-gold font-semibold">{formatCurrency(totalAmount)}</span>
            </div>
          </div>

          {/* Visual Breakdown */}
          <div className="mt-4">
            <div className="h-3 rounded-full overflow-hidden bg-warm-white/10 flex">
              <div className="bg-gold transition-all duration-500" style={{ width: `${principalPercentage}%` }} />
              <div
                className="bg-warm-white/40 transition-all duration-500"
                style={{ width: `${interestPercentage}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs font-sans">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gold" />
                <span className="text-warm-white/70">Principal ({principalPercentage.toFixed(0)}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-warm-white/40" />
                <span className="text-warm-white/70">Interest ({interestPercentage.toFixed(0)}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
