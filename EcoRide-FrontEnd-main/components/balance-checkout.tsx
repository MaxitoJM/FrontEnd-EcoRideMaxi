"use client"

import type React from "react"
import { useState } from "react"
import { CheckCircle2, XCircle, Loader2, CreditCard, Lock, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface BalanceCheckoutProps {
  amount: number // Total amount to charge
  subtotal: number // Amount that will be added to user balance
  tax: number
  processingFee: number
  userId: string
  currency: "USD" | "COP"
  originalAmount: number
  onSuccess?: () => void
  onCancel?: () => void
}

export default function BalanceCheckout({
  amount,
  subtotal,
  tax,
  processingFee,
  userId,
  currency,
  originalAmount,
  onSuccess,
  onCancel,
}: BalanceCheckoutProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState<string>("")

  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")

  const EXCHANGE_RATE = 4200 // 1 USD = 4200 COP (approximate)

  const amountCOP = amount * EXCHANGE_RATE
  const subtotalCOP = subtotal * EXCHANGE_RATE
  const taxCOP = tax * EXCHANGE_RATE
  const processingFeeCOP = processingFee * EXCHANGE_RATE

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "")
    const match = cleaned.match(/.{1,4}/g)
    return match ? match.join(" ") : cleaned
  }

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`
    }
    return cleaned
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, "")
    if (/^\d*$/.test(value) && value.length <= 16) {
      setCardNumber(formatCardNumber(value))
    }
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "")
    if (value.length <= 4) {
      setExpiryDate(formatExpiryDate(value))
    }
  }

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (/^\d*$/.test(value) && value.length <= 4) {
      setCvv(value)
    }
  }

  const validateForm = () => {
    if (!cardName.trim()) {
      setErrorMessage("Por favor ingresa el nombre del titular")
      return false
    }
    if (cardNumber.replace(/\s/g, "").length !== 16) {
      setErrorMessage("El número de tarjeta debe tener 16 dígitos")
      return false
    }
    if (expiryDate.length !== 5) {
      setErrorMessage("Por favor ingresa una fecha de expiración válida (MM/YY)")
      return false
    }
    if (cvv.length < 3) {
      setErrorMessage("El CVV debe tener al menos 3 dígitos")
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsProcessing(true)
    setErrorMessage("")

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/process`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({
          userId: userId,
          amount: amount,
          subtotal: subtotal,
          tax: tax,
          processingFee: processingFee,
          currency: "USD",
          originalCurrency: currency,
          originalAmount: originalAmount,
          transactionType: "BALANCE_RECHARGE",
          description: "Recarga de saldo EcoRide",
          // Card data - backend will process with Stripe
          cardData: {
            cardNumber: cardNumber.replace(/\s/g, ""),
            cardName: cardName,
            expiryMonth: expiryDate.split("/")[0],
            expiryYear: expiryDate.split("/")[1],
            cvv: cvv,
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Error al procesar el pago")
      }

      const result = await response.json()

      setPaymentStatus("success")
      setTimeout(() => {
        onSuccess?.()
      }, 2000)
    } catch (error: any) {
      console.error("[v0] Payment error:", error)
      setErrorMessage(error.message || "Error al procesar el pago. Por favor intenta nuevamente.")
      setPaymentStatus("error")
    } finally {
      setIsProcessing(false)
    }
  }

  if (paymentStatus === "success") {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-center sm:p-8">
        <div className="mb-4 rounded-full bg-emerald-100 p-3">
          <CheckCircle2 className="h-10 w-10 text-emerald-600 sm:h-12 sm:w-12" />
        </div>
        <h3 className="mb-2 text-xl font-bold text-foreground sm:text-2xl">¡Pago exitoso!</h3>
        <p className="mb-2 text-sm text-muted-foreground sm:text-base">Tu saldo ha sido recargado correctamente</p>
        <p className="mb-6 text-lg font-semibold text-emerald-600 sm:text-xl">+${subtotal.toFixed(2)} USD</p>
        <Button onClick={onSuccess} className="w-full bg-emerald-600 hover:bg-emerald-700 sm:w-auto">
          Ir al Dashboard
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3">
        <Lock className="h-5 w-5 text-emerald-600" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
          <span className="text-sm font-semibold text-emerald-900">Pago Seguro con</span>
          <svg className="h-5 w-auto" viewBox="0 0 60 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V5.57h3.76l.08 1.02a4.7 4.7 0 0 1 3.23-1.29c2.9 0 5.62 2.6 5.62 7.4 0 5.23-2.7 7.6-5.65 7.6zM40 8.95c-.95 0-1.54.34-1.97.81l.02 6.12c.4.44.98.78 1.95.78 1.52 0 2.54-1.65 2.54-3.87 0-2.15-1.04-3.84-2.54-3.84zM28.24 5.57h4.13v14.44h-4.13V5.57zm0-4.7L32.37 0v3.36l-4.13.88V.88zm-4.32 9.35v9.79H19.8V5.57h3.7l.12 1.22c1-1.77 3.07-1.41 3.62-1.22v3.79c-.52-.17-2.29-.43-3.32.86zm-8.55 4.72c0 2.43 2.6 1.68 3.12 1.46v3.36c-.55.3-1.54.54-2.89.54a4.15 4.15 0 0 1-4.27-4.24l.01-13.17 4.02-.86v3.54h3.14V9.1h-3.13v5.85zm-4.91.7c0 2.97-2.31 4.66-5.73 4.66a11.2 11.2 0 0 1-4.46-.93v-3.93c1.38.75 3.1 1.31 4.46 1.31.92 0 1.53-.24 1.53-1C6.26 13.77 0 14.51 0 9.95 0 7.04 2.28 5.3 5.62 5.3c1.36 0 2.72.2 4.09.75v3.88a9.23 9.23 0 0 0-4.1-1.06c-.86 0-1.44.25-1.44.9 0 1.85 6.29.97 6.29 5.88z"
              fill="#635BFF"
            />
          </svg>
        </div>
      </div>

      <div className="space-y-4 rounded-lg border-2 border-muted bg-card p-4 shadow-sm sm:p-6">
        <div className="flex items-center gap-2 border-b pb-3">
          <div className="rounded-full bg-emerald-100 p-2">
            <CreditCard className="h-5 w-5 text-emerald-600" />
          </div>
          <span className="text-base font-semibold text-foreground">Información de la Tarjeta</span>
        </div>

        {/* Card Number */}
        <div className="space-y-2">
          <Label htmlFor="cardNumber" className="text-sm font-medium">
            Número de Tarjeta
          </Label>
          <div className="relative">
            <Input
              id="cardNumber"
              type="text"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={handleCardNumberChange}
              maxLength={19}
              required
              className="h-12 border-2 pl-4 pr-12 font-mono text-base focus:border-emerald-500"
            />
            <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Cardholder Name */}
        <div className="space-y-2">
          <Label htmlFor="cardName" className="text-sm font-medium">
            Nombre del Titular
          </Label>
          <Input
            id="cardName"
            type="text"
            placeholder="NOMBRE APELLIDO"
            value={cardName}
            onChange={(e) => setCardName(e.target.value.toUpperCase())}
            required
            className="h-12 border-2 uppercase focus:border-emerald-500"
          />
        </div>

        {/* Expiry and CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="expiry" className="text-sm font-medium">
              Fecha de Expiración
            </Label>
            <Input
              id="expiry"
              type="text"
              placeholder="MM/YY"
              value={expiryDate}
              onChange={handleExpiryChange}
              maxLength={5}
              required
              className="h-12 border-2 font-mono focus:border-emerald-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cvv" className="text-sm font-medium">
              CVV
            </Label>
            <Input
              id="cvv"
              type="text"
              placeholder="123"
              value={cvv}
              onChange={handleCvvChange}
              maxLength={4}
              required
              className="h-12 border-2 font-mono focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <Alert variant="destructive" className="border-2">
          <XCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">{errorMessage}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-3 rounded-lg border-2 border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center gap-2 border-b border-emerald-200 pb-2">
          <DollarSign className="h-5 w-5 text-emerald-600" />
          <span className="font-semibold text-foreground">Resumen del Pago</span>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <div className="text-right">
              <div className="font-semibold text-foreground">${subtotal.toFixed(2)} USD</div>
              <div className="text-xs text-muted-foreground">${subtotalCOP.toLocaleString("es-CO")} COP</div>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">IVA (19%)</span>
            <div className="text-right">
              <div className="font-medium text-foreground">${tax.toFixed(2)} USD</div>
              <div className="text-xs text-muted-foreground">${taxCOP.toLocaleString("es-CO")} COP</div>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Comisión (2.9% + $0.30)</span>
            <div className="text-right">
              <div className="font-medium text-foreground">${processingFee.toFixed(2)} USD</div>
              <div className="text-xs text-muted-foreground">${processingFeeCOP.toLocaleString("es-CO")} COP</div>
            </div>
          </div>
        </div>

        <div className="border-t-2 border-emerald-300 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-base font-bold text-foreground">Total a Pagar</span>
            <div className="text-right">
              <div className="text-xl font-bold text-emerald-600">${amount.toFixed(2)} USD</div>
              <div className="text-sm font-semibold text-emerald-700">${amountCOP.toLocaleString("es-CO")} COP</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isProcessing}
          className="h-12 w-full border-2 sm:w-auto bg-transparent"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          disabled={isProcessing}
          className="h-12 w-full bg-emerald-600 text-base font-semibold hover:bg-emerald-700 sm:flex-1"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Procesando pago...
            </>
          ) : (
            <>
              <Lock className="mr-2 h-5 w-5" />
              Pagar ${amount.toFixed(2)} USD
            </>
          )}
        </Button>
      </div>

      <div className="flex items-center justify-center gap-2 rounded-lg bg-muted/50 p-3 text-center">
        <Lock className="h-4 w-4 text-muted-foreground" />
        <p className="text-xs text-muted-foreground">
          Transacción protegida con encriptación SSL de 256 bits y certificación PCI DSS
        </p>
      </div>
    </form>
  )
}
