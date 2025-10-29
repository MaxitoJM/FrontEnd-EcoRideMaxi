"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Info, Shield, RefreshCw } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import BalanceCheckout from "@/components/balance-checkout"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const TAX_RATE = 0.19 // IVA 19% en Colombia
const PROCESSING_FEE_RATE = 0.029 // 2.9% Stripe processing fee
const PROCESSING_FEE_FIXED = 0.3 // $0.30 USD fixed fee

const USD_TO_COP_RATE = 4200 // 1 USD = 4200 COP (aproximado)

export default function CargarSaldoPage() {
  const [amount, setAmount] = useState<string>("")
  const [currency, setCurrency] = useState<"USD" | "COP">("USD")
  const [showCheckout, setShowCheckout] = useState(false)
  const [error, setError] = useState<string>("")

  // TODO: Replace with actual user ID from your Java backend
  const userId = "user-123"

  const calculateCharges = (baseAmount: number, curr: "USD" | "COP") => {
    const amountInUSD = curr === "COP" ? baseAmount / USD_TO_COP_RATE : baseAmount

    const subtotal = amountInUSD
    const tax = subtotal * TAX_RATE
    const processingFee = subtotal * PROCESSING_FEE_RATE + PROCESSING_FEE_FIXED
    const total = subtotal + tax + processingFee

    return {
      subtotal,
      tax,
      processingFee,
      total,
      subtotalInCurrency: curr === "COP" ? subtotal * USD_TO_COP_RATE : subtotal,
      taxInCurrency: curr === "COP" ? tax * USD_TO_COP_RATE : tax,
      processingFeeInCurrency: curr === "COP" ? processingFee * USD_TO_COP_RATE : processingFee,
      totalInCurrency: curr === "COP" ? total * USD_TO_COP_RATE : total,
    }
  }

  const amountNumber = Number.parseFloat(amount) || 0
  const charges = calculateCharges(amountNumber, currency)

  const handleAmountChange = (value: string) => {
    // Only allow numbers and one decimal point
    const regex = /^\d*\.?\d{0,2}$/
    if (regex.test(value) || value === "") {
      setAmount(value)
      setError("")
    }
  }

  const handleContinue = () => {
    const amountNum = Number.parseFloat(amount)

    if (!amount || amountNum <= 0) {
      setError("Por favor ingresa un monto válido")
      return
    }

    if (currency === "USD") {
      if (amountNum < 5) {
        setError("El monto mínimo de recarga es $5 USD")
        return
      }
      if (amountNum > 1000) {
        setError("El monto máximo de recarga es $1,000 USD")
        return
      }
    } else {
      if (amountNum < 20000) {
        setError("El monto mínimo de recarga es $20,000 COP")
        return
      }
      if (amountNum > 4200000) {
        setError("El monto máximo de recarga es $4,200,000 COP")
        return
      }
    }

    setError("")
    setShowCheckout(true)
  }

  const handleSuccess = async () => {
    setShowCheckout(false)
    // Redirect to dashboard - balance already updated by backend
    window.location.href = "/dashboard"
  }

  const handleCancel = () => {
    setShowCheckout(false)
  }

  const formatCurrency = (value: number, curr: "USD" | "COP") => {
    if (curr === "COP") {
      return `$${Math.round(value).toLocaleString("es-CO")} COP`
    }
    return `$${value.toFixed(2)} USD`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/dashboard" className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700">
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Volver al Dashboard</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="mx-auto max-w-2xl">
          {/* Title Section */}
          <div className="mb-6 text-center sm:mb-8">
            <div className="mb-4 inline-flex items-center justify-center rounded-full bg-emerald-100 p-3">
              <CreditCard className="h-6 w-6 text-emerald-600 sm:h-8 sm:w-8" />
            </div>
            <h1 className="mb-2 text-balance text-2xl font-bold text-foreground sm:text-3xl">Cargar Saldo</h1>
            <p className="text-pretty text-sm text-muted-foreground sm:text-base">
              Ingresa el monto que deseas recargar a tu cuenta EcoRide
            </p>
          </div>

          {/* Amount Input Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Monto a Recargar</CardTitle>
              <CardDescription className="text-sm">Selecciona tu moneda e ingresa la cantidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="currency">Moneda</Label>
                <Select value={currency} onValueChange={(value: "USD" | "COP") => setCurrency(value)}>
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">Dólar Estadounidense (USD)</SelectItem>
                    <SelectItem value="COP">Peso Colombiano (COP)</SelectItem>
                  </SelectContent>
                </Select>
                {currency === "COP" && (
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <RefreshCw className="h-3 w-3" />
                    Tasa de cambio: 1 USD = {USD_TO_COP_RATE.toLocaleString("es-CO")} COP
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Monto ({currency})</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base font-semibold text-muted-foreground sm:text-lg">
                    $
                  </span>
                  <Input
                    id="amount"
                    type="text"
                    inputMode="decimal"
                    placeholder={currency === "USD" ? "0.00" : "0"}
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    className="pl-8 text-base font-semibold sm:text-lg"
                    aria-describedby="amount-error"
                  />
                </div>
                {error && (
                  <p id="amount-error" className="text-sm text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {currency === "USD"
                    ? "Mínimo: $5 USD | Máximo: $1,000 USD"
                    : "Mínimo: $20,000 COP | Máximo: $4,200,000 COP"}
                </p>
              </div>

              {/* Quick Amount Buttons */}
              <div className="space-y-2">
                <Label>Montos sugeridos</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {currency === "USD"
                    ? [10, 25, 50, 100].map((quickAmount) => (
                        <Button
                          key={quickAmount}
                          variant="outline"
                          onClick={() => setAmount(quickAmount.toString())}
                          className="hover:border-emerald-600 hover:bg-emerald-50"
                        >
                          ${quickAmount}
                        </Button>
                      ))
                    : [50000, 100000, 200000, 500000].map((quickAmount) => (
                        <Button
                          key={quickAmount}
                          variant="outline"
                          onClick={() => setAmount(quickAmount.toString())}
                          className="text-xs hover:border-emerald-600 hover:bg-emerald-50 sm:text-sm"
                        >
                          ${(quickAmount / 1000).toFixed(0)}k
                        </Button>
                      ))}
                </div>
              </div>

              {/* Charges Breakdown */}
              {amountNumber > 0 && (
                <div className="space-y-3 rounded-lg border bg-muted/50 p-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Info className="h-4 w-4" />
                    <span>Desglose de Cargos</span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">{formatCurrency(charges.subtotalInCurrency, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">IVA (19%)</span>
                      <span className="font-medium">{formatCurrency(charges.taxInCurrency, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Comisión (2.9% + $0.30)</span>
                      <span className="font-medium">{formatCurrency(charges.processingFeeInCurrency, currency)}</span>
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between">
                        <span className="font-semibold text-foreground">Total a pagar</span>
                        <span className="text-base font-bold text-emerald-600 sm:text-lg">
                          {formatCurrency(charges.totalInCurrency, currency)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md bg-emerald-50 p-3 text-sm text-emerald-900">
                    <p className="font-medium">
                      Recibirás en tu cuenta: {formatCurrency(charges.subtotalInCurrency, currency)}
                    </p>
                    {currency === "COP" && (
                      <p className="mt-1 text-xs">Equivalente a ${charges.subtotal.toFixed(2)} USD</p>
                    )}
                  </div>
                </div>
              )}

              <Button
                onClick={handleContinue}
                disabled={!amount || Number.parseFloat(amount) <= 0}
                className="w-full bg-emerald-600 hover:bg-emerald-700"
                size="lg"
              >
                Continuar al Pago
              </Button>
            </CardContent>
          </Card>

          {/* Security Info */}
          <Card className="border-emerald-200 bg-emerald-50/50">
            <CardContent className="p-4 sm:pt-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="rounded-full bg-emerald-100 p-2">
                  <Shield className="h-4 w-4 text-emerald-600 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <h3 className="mb-1 text-sm font-semibold text-foreground sm:text-base">Pagos 100% Seguros</h3>
                  <p className="text-pretty text-xs text-muted-foreground sm:text-sm">
                    Todos los pagos son procesados de forma segura por Stripe con tarjeta de débito o crédito,
                    cumpliendo con los estándares PCI DSS. Nunca almacenamos información de tu tarjeta.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
        <DialogContent className="max-h-[85vh] w-[95vw] max-w-[95vw] overflow-y-auto p-4 sm:max-h-[90vh] sm:max-w-2xl sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-balance text-base sm:text-lg">
              Completar Pago - {formatCurrency(charges.total, "USD")}
            </DialogTitle>
          </DialogHeader>
          <BalanceCheckout
            amount={charges.total}
            subtotal={charges.subtotal}
            tax={charges.tax}
            processingFee={charges.processingFee}
            userId={userId}
            currency={currency}
            originalAmount={amountNumber}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
