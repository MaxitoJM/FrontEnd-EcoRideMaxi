export interface PaymentTransaction {
  id: string
  userId: string
  subtotal: number // Amount added to user balance
  tax: number // Tax amount (IVA)
  processingFee: number // Stripe processing fee
  totalAmount: number // Total charged amount
  packageId?: string // Optional, for legacy package-based payments
  stripeSessionId: string
  status: "pending" | "completed" | "failed" | "refunded"
  timestamp: string
  description?: string
  currency: string // USD, COP, etc.
}

export interface BalanceValidation {
  isValid: boolean
  currentBalance: number
  requiredAmount: number
  message?: string
}

export interface PaymentMethod {
  id: string
  type: "card" | "bank_account"
  last4: string
  brand?: string
  expiryMonth?: number
  expiryYear?: number
  isDefault: boolean
}

export interface ChargeBreakdown {
  subtotal: number
  tax: number
  processingFee: number
  total: number
}

export interface BalanceRechargeRequest {
  amount: number
  tax: number
  processingFee: number
  totalCharged: number
  transactionType: "BALANCE_RECHARGE"
  currency: string
}

export interface BackendPaymentRequest {
  paymentMethodId: string // Stripe payment method token
  userId: string
  amount: number // Total amount to charge
  subtotal: number // Amount to add to wallet
  tax: number
  processingFee: number
  currency: "USD"
  originalCurrency: "USD" | "COP"
  originalAmount: number
  transactionType: "BALANCE_RECHARGE"
  description: string
}

export interface BackendPaymentResponse {
  success: boolean
  transactionId: string
  newBalance: number
  message: string
  chargeId?: string // Stripe charge ID
}
