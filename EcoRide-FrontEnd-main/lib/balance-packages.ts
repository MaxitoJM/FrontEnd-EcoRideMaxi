export interface BalancePackage {
  id: string
  name: string
  amount: number // Amount in COP (Colombian Pesos)
  priceInCents: number // Price in cents (USD)
  bonus?: number // Bonus amount in COP
  popular?: boolean
}

// Source of truth for balance packages
export const BALANCE_PACKAGES: BalancePackage[] = [
  {
    id: "balance-10k",
    name: "Básico",
    amount: 10000,
    priceInCents: 250, // $2.50 USD
  },
  {
    id: "balance-30k",
    name: "Popular",
    amount: 30000,
    priceInCents: 700, // $7.00 USD
    bonus: 2000,
    popular: true,
  },
  {
    id: "balance-50k",
    name: "Premium",
    amount: 50000,
    priceInCents: 1100, // $11.00 USD
    bonus: 5000,
  },
  {
    id: "balance-100k",
    name: "Mega",
    amount: 100000,
    priceInCents: 2000, // $20.00 USD
    bonus: 15000,
  },
]
