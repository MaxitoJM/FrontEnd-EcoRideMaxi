import type { BalanceRechargeRequest } from "@/types/payment"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"

export async function fetchUserData(userId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // Agregar token de autenticación si es necesario
        // 'Authorization': `Bearer ${token}`
      },
    })

    if (!response.ok) {
      throw new Error("Error fetching user data")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error fetching user data:", error)
    throw error
  }
}

export async function fetchStations() {
  try {
    const response = await fetch(`${API_BASE_URL}/stations`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Error fetching stations")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error fetching stations:", error)
    throw error
  }
}

export async function createReservation(bikeId: string, userId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        bikeId,
        userId,
        startTime: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Error creating reservation")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error creating reservation:", error)
    throw error
  }
}

export async function endTrip(reservationId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}/end`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        endTime: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Error ending trip")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error ending trip:", error)
    throw error
  }
}

export async function updateUserBalance(userId: string, rechargeData: BalanceRechargeRequest) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/balance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Add authentication token if needed
        // 'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        ...rechargeData,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Error updating user balance")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error updating balance:", error)
    throw error
  }
}

export async function getPaymentHistory(userId: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/payments`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error("Error fetching payment history")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error fetching payment history:", error)
    throw error
  }
}

export async function createPaymentRecord(
  userId: string,
  paymentData: {
    subtotal: number
    tax: number
    processingFee: number
    totalAmount: number
    stripeSessionId: string
    status: string
    currency: string
  },
) {
  try {
    const response = await fetch(`${API_BASE_URL}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        ...paymentData,
        timestamp: new Date().toISOString(),
      }),
    })

    if (!response.ok) {
      throw new Error("Error creating payment record")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error creating payment record:", error)
    throw error
  }
}

export async function validateBalance(userId: string, requiredAmount: number) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/balance/validate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        requiredAmount,
      }),
    })

    if (!response.ok) {
      throw new Error("Error validating balance")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Error validating balance:", error)
    throw error
  }
}
