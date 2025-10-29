"use client"

import { useState, useEffect } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsCard } from "@/components/stats-card"
import { MapView } from "@/components/map-view"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Zap, MapPin, Clock, Battery, DollarSign, Search, Navigation, TrendingUp, Wallet } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface UserData {
  name: string
  email: string
  balance: number
  totalTrips: number
  walletId: string
  memberSince: string
}

const stations = [
  {
    id: 1,
    name: "Estación Parque 93",
    address: "Cra. 13 #93-40, Bogotá",
    distance: "0.5 km",
    mechanical: 0,
    electric: 11,
    available: 11,
    total: 15,
    lat: 4.6764,
    lng: -74.0469,
  },
  {
    id: 2,
    name: "Estación Zona Rosa",
    address: "Calle 82 #12-20, Bogotá",
    distance: "1.2 km",
    mechanical: 0,
    electric: 7,
    available: 7,
    total: 12,
    lat: 4.6656,
    lng: -74.0547,
  },
  {
    id: 3,
    name: "Estación Universidad Nacional",
    address: "Cra. 30 #45-03, Bogotá",
    distance: "2.1 km",
    mechanical: 0,
    electric: 17,
    available: 17,
    total: 20,
    lat: 4.6367,
    lng: -74.0834,
  },
  {
    id: 4,
    name: "Estación Centro Internacional",
    address: "Calle 26 #13-50, Bogotá",
    distance: "3.5 km",
    mechanical: 0,
    electric: 14,
    available: 14,
    total: 18,
    lat: 4.6097,
    lng: -74.0817,
  },
]

const bikes = [
  { id: "BE-001", type: "electric", battery: 95, station: "Estación Parque 93" },
  { id: "BE-002", type: "electric", battery: 78, station: "Estación Parque 93" },
  { id: "BE-003", type: "electric", battery: 88, station: "Estación Zona Rosa" },
  { id: "BE-004", type: "electric", battery: 92, station: "Estación Universidad Nacional" },
  { id: "BE-005", type: "electric", battery: 85, station: "Estación Centro Internacional" },
]

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData>({
    name: "Juan Pérez",
    email: "juan@email.com",
    balance: 150.0,
    totalTrips: 47,
    walletId: "WALLET-12345",
    memberSince: "2024-01",
  })

  const [selectedStation, setSelectedStation] = useState<number | null>(null)
  const [selectedBike, setSelectedBike] = useState<string | null>(null)
  const [activeReservation, setActiveReservation] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const { toast } = useToast()

  useEffect(() => {
    // Aquí conectarás con tu API Java
    // Ejemplo: fetch('http://tu-backend-java.com/api/user/profile')
    //   .then(res => res.json())
    //   .then(data => setUserData(data))

    console.log("[v0] Dashboard mounted, ready to fetch user data from Java backend")
  }, [])

  const handleReserveBike = (bikeId: string, bikeType: string) => {
    const cost = 20

    if (userData.balance < cost) {
      toast({
        title: "Saldo insuficiente",
        description: "Por favor recarga tu cuenta para continuar",
        variant: "destructive",
      })
      return
    }

    setSelectedBike(bikeId)
    setActiveReservation({
      bikeId,
      bikeType,
      startTime: new Date(),
      cost,
    })

    toast({
      title: "Reserva confirmada",
      description: `Bicicleta ${bikeId} reservada exitosamente`,
    })
  }

  const handleEndTrip = () => {
    if (activeReservation) {
      const duration = Math.floor((new Date().getTime() - activeReservation.startTime.getTime()) / 1000 / 60)
      toast({
        title: "Viaje finalizado",
        description: `Duración: ${duration} minutos. Costo: $${activeReservation.cost}`,
      })
      setActiveReservation(null)
      setSelectedBike(null)
    }
  }

  const filteredStations = stations.filter(
    (station) =>
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.address.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader userName={userData.name} />

      <main className="container mx-auto px-4 py-6 sm:py-8 lg:py-8">
        <div className="mb-6 sm:mb-8 lg:mb-8">
          <h1 className="text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-4xl">
            Hola, {userData.name.split(" ")[0]}
          </h1>
          <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base lg:text-base">
            Bienvenido de nuevo a EcoRide. ¿Listo para tu próximo viaje?
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:mb-8 sm:gap-4 lg:mb-8 lg:grid-cols-3">
          <StatsCard
            title="Viajes Realizados"
            value={userData.totalTrips.toString()}
            description="Total de viajes completados"
            icon={<TrendingUp className="h-5 w-5 text-primary" />}
            trend="+12% este mes"
          />
          <StatsCard
            title="Saldo Activo"
            value={`$${userData.balance.toFixed(2)}`}
            description="Disponible para usar"
            icon={<DollarSign className="h-5 w-5 text-green-600" />}
            action={
              <Link href="/cargar-saldo">
                <Button size="sm" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Recargar
                </Button>
              </Link>
            }
          />
          <StatsCard
            title="Mi Wallet"
            value={userData.walletId}
            description="ID de tu billetera digital"
            icon={<Wallet className="h-5 w-5 text-amber-600" />}
            badge={<Badge variant="secondary">Activa</Badge>}
          />
        </div>

        {activeReservation && (
          <Alert className="mb-6 border-primary bg-primary/10 sm:mb-6">
            <Clock className="h-4 w-4 text-primary" />
            <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-foreground">Viaje en curso - {activeReservation.bikeId}</p>
                <p className="text-sm text-muted-foreground">Tipo: Bicicleta Eléctricamente Asistida</p>
              </div>
              <Button onClick={handleEndTrip} variant="destructive" size="sm" className="w-full sm:w-auto">
                Finalizar Viaje
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="mb-6 sm:mb-6">
          <Card>
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-balance text-lg sm:text-xl">Mapa de Estaciones en Bogotá</CardTitle>
              <CardDescription className="text-pretty text-sm">
                Encuentra estaciones cercanas y verifica disponibilidad en tiempo real
              </CardDescription>
            </CardHeader>
            <CardContent className="p-2 sm:p-6 lg:p-6">
              <MapView stations={stations} selectedStation={selectedStation} onStationSelect={setSelectedStation} />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <div>
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-lg sm:text-xl">Estaciones Cercanas</CardTitle>
                <CardDescription className="text-pretty text-sm">
                  Encuentra bicicletas eléctricamente asistidas cerca de ti
                </CardDescription>
                <div className="relative mt-4 sm:mt-4">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar estación..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4 p-4 sm:p-6">
                {filteredStations.map((station) => (
                  <Card
                    key={station.id}
                    className={`cursor-pointer transition-colors ${
                      selectedStation === station.id ? "border-primary bg-primary/5" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedStation(station.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 flex-shrink-0 text-primary" />
                            <h3 className="text-balance font-semibold text-foreground sm:text-base">{station.name}</h3>
                          </div>
                          <p className="mt-1 text-pretty text-sm text-muted-foreground sm:text-sm">{station.address}</p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm sm:gap-4 sm:text-sm">
                            <div className="flex items-center gap-1">
                              <Navigation className="h-3 w-3 text-muted-foreground" />
                              <span className="text-muted-foreground">{station.distance}</span>
                            </div>
                            <Badge variant="secondary" className="text-sm">
                              {station.available}/{station.total} disponibles
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 rounded-md bg-muted p-3">
                        <Zap className="h-5 w-5 flex-shrink-0 text-primary" />
                        <div className="flex-1">
                          <p className="text-xs text-muted-foreground">Bicicletas Eléctricamente Asistidas</p>
                          <p className="font-semibold text-foreground sm:text-base">{station.electric} disponibles</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          GPS
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-lg sm:text-xl">Bicicletas Disponibles</CardTitle>
                <CardDescription className="text-pretty text-sm">
                  Todas nuestras bicicletas son eléctricamente asistidas, seguras y localizables
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  {bikes.map((bike) => (
                    <Card key={bike.id} className="border-border">
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                              <Zap className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground sm:text-base">{bike.id}</p>
                              <p className="text-sm text-muted-foreground sm:text-sm">
                                Bicicleta Eléctricamente Asistida
                              </p>
                              <div className="mt-1 flex items-center gap-2">
                                <Battery className="h-3 w-3 text-primary" />
                                <span className="text-xs text-muted-foreground">{bike.battery}% batería</span>
                                <Badge variant="outline" className="text-xs">
                                  GPS
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <Button
                            onClick={() => handleReserveBike(bike.id, bike.type)}
                            disabled={!!activeReservation}
                            size="sm"
                            className="w-full sm:w-auto"
                          >
                            $20/hr
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
