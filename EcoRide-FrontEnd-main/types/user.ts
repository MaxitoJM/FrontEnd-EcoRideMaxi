export interface UserData {
  id: string
  name: string
  email: string
  balance: number
  totalTrips: number
  subscriptionPlan: "Basic" | "Premium" | "Enterprise"
  memberSince: string
  avatar?: string
}

export interface Trip {
  id: string
  bikeId: string
  bikeType: "mechanical" | "electric"
  startTime: string
  endTime: string
  duration: number
  cost: number
  startStation: string
  endStation: string
  distance: number
}

export interface Station {
  id: number
  name: string
  address: string
  distance: string
  mechanical: number
  electric: number
  available: number
  total: number
  lat: number
  lng: number
  status: "active" | "maintenance" | "inactive"
}

export interface Bike {
  id: string
  type: "mechanical" | "electric"
  battery: number | null
  station: string
  status: "available" | "in-use" | "maintenance"
}
