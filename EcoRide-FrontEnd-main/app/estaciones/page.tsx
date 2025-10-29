"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  MapPin,
  Navigation,
  Bike,
  Zap,
  Clock,
  Phone,
  Search,
  Filter,
  TrendingUp,
  AlertCircle,
  CheckCircle,
} from "lucide-react"

// Datos simulados de estaciones con información en tiempo real
const stationsData = [
  {
    id: 1,
    name: "Estación Centro",
    address: "Av. Reforma 123, Col. Centro",
    coordinates: { lat: 19.4326, lng: -99.1332 },
    distance: "0.5 km",
    mechanical: 8,
    electric: 3,
    available: 11,
    total: 15,
    capacity: 73,
    status: "operational",
    hours: "24/7",
    phone: "+52 55 1234 5678",
    lastUpdate: "Hace 2 min",
    trend: "stable",
  },
  {
    id: 2,
    name: "Estación Parque",
    address: "Calle Juárez 456, Col. Juárez",
    coordinates: { lat: 19.4285, lng: -99.1477 },
    distance: "1.2 km",
    mechanical: 5,
    electric: 2,
    available: 7,
    total: 12,
    capacity: 58,
    status: "operational",
    hours: "24/7",
    phone: "+52 55 1234 5679",
    lastUpdate: "Hace 1 min",
    trend: "decreasing",
  },
  {
    id: 3,
    name: "Estación Universidad",
    address: "Av. Universidad 789, Col. Del Valle",
    coordinates: { lat: 19.3371, lng: -99.1872 },
    distance: "2.1 km",
    mechanical: 12,
    electric: 5,
    available: 17,
    total: 20,
    capacity: 85,
    status: "operational",
    hours: "24/7",
    phone: "+52 55 1234 5680",
    lastUpdate: "Hace 3 min",
    trend: "increasing",
  },
  {
    id: 4,
    name: "Estación Polanco",
    address: "Av. Masaryk 321, Col. Polanco",
    coordinates: { lat: 19.4338, lng: -99.1944 },
    distance: "3.5 km",
    mechanical: 2,
    electric: 1,
    available: 3,
    total: 10,
    capacity: 30,
    status: "low-availability",
    hours: "24/7",
    phone: "+52 55 1234 5681",
    lastUpdate: "Hace 5 min",
    trend: "decreasing",
  },
  {
    id: 5,
    name: "Estación Roma",
    address: "Calle Orizaba 147, Col. Roma",
    coordinates: { lat: 19.4167, lng: -99.1569 },
    distance: "1.8 km",
    mechanical: 0,
    electric: 0,
    available: 0,
    total: 15,
    capacity: 0,
    status: "maintenance",
    hours: "Cerrada temporalmente",
    phone: "+52 55 1234 5682",
    lastUpdate: "Hace 10 min",
    trend: "stable",
  },
]

export default function EstacionesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStation, setSelectedStation] = useState<number | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")

  const filteredStations = stationsData.filter((station) => {
    const matchesSearch =
      station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      station.address.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "available" && station.available > 0) ||
      (filterStatus === "low" && station.capacity < 50 && station.status === "operational") ||
      (filterStatus === "maintenance" && station.status === "maintenance")

    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return (
          <Badge className="bg-primary text-primary-foreground">
            <CheckCircle className="mr-1 h-3 w-3" />
            Operativa
          </Badge>
        )
      case "low-availability":
        return (
          <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400">
            <AlertCircle className="mr-1 h-3 w-3" />
            Baja Disponibilidad
          </Badge>
        )
      case "maintenance":
        return (
          <Badge variant="destructive">
            <AlertCircle className="mr-1 h-3 w-3" />
            Mantenimiento
          </Badge>
        )
      default:
        return null
    }
  }

  const getTrendIcon = (trend: string) => {
    if (trend === "increasing") {
      return <TrendingUp className="h-4 w-4 text-primary" />
    }
    if (trend === "decreasing") {
      return <TrendingUp className="h-4 w-4 rotate-180 text-destructive" />
    }
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance text-foreground">Estaciones</h1>
          <p className="text-muted-foreground">
            Encuentra estaciones cercanas y verifica disponibilidad en tiempo real
          </p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar estación por nombre o dirección..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  onClick={() => setFilterStatus("all")}
                  size="sm"
                  className={filterStatus !== "all" ? "bg-transparent" : ""}
                >
                  Todas
                </Button>
                <Button
                  variant={filterStatus === "available" ? "default" : "outline"}
                  onClick={() => setFilterStatus("available")}
                  size="sm"
                  className={filterStatus !== "available" ? "bg-transparent" : ""}
                >
                  Disponibles
                </Button>
                <Button
                  variant={filterStatus === "low" ? "default" : "outline"}
                  onClick={() => setFilterStatus("low")}
                  size="sm"
                  className={filterStatus !== "low" ? "bg-transparent" : ""}
                >
                  <Filter className="mr-1 h-3 w-3" />
                  Baja
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="mb-6 grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Estaciones</p>
                  <p className="text-2xl font-bold text-foreground">{stationsData.length}</p>
                </div>
                <MapPin className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Bicicletas Disponibles</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stationsData.reduce((acc, station) => acc + station.available, 0)}
                  </p>
                </div>
                <Bike className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Eléctricas</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stationsData.reduce((acc, station) => acc + station.electric, 0)}
                  </p>
                </div>
                <Zap className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Mecánicas</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stationsData.reduce((acc, station) => acc + station.mechanical, 0)}
                  </p>
                </div>
                <Bike className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stations List */}
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredStations.map((station) => (
            <Card
              key={station.id}
              className={`cursor-pointer transition-all ${
                selectedStation === station.id ? "border-primary shadow-lg" : "hover:shadow-md"
              }`}
              onClick={() => setSelectedStation(station.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-xl">{station.name}</CardTitle>
                      {getTrendIcon(station.trend)}
                    </div>
                    <CardDescription className="mt-1 flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span>{station.address}</span>
                    </CardDescription>
                  </div>
                  {getStatusBadge(station.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Availability Progress */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Disponibilidad</span>
                    <span className="font-semibold text-foreground">
                      {station.available}/{station.total} bicicletas
                    </span>
                  </div>
                  <Progress value={station.capacity} className="h-2" />
                  <p className="mt-1 text-xs text-muted-foreground">{station.capacity}% de capacidad</p>
                </div>

                {/* Bike Types */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                      <Bike className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Mecánicas</p>
                      <p className="text-lg font-bold text-foreground">{station.mechanical}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Zap className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Eléctricas</p>
                      <p className="text-lg font-bold text-foreground">{station.electric}</p>
                    </div>
                  </div>
                </div>

                {/* Station Info */}
                <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Navigation className="h-4 w-4" />
                    <span>{station.distance}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{station.hours}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    <span>{station.phone}</span>
                  </div>
                </div>

                {/* Last Update */}
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <p className="text-xs text-muted-foreground">Actualizado: {station.lastUpdate}</p>
                  <Button size="sm" disabled={station.status === "maintenance"}>
                    <Navigation className="mr-2 h-3 w-3" />
                    Cómo Llegar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredStations.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MapPin className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-lg font-semibold text-foreground">No se encontraron estaciones</p>
              <p className="text-sm text-muted-foreground">Intenta con otros términos de búsqueda</p>
            </CardContent>
          </Card>
        )}

        {/* Map Placeholder */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Mapa de Estaciones</CardTitle>
            <CardDescription>Visualiza todas las estaciones en el mapa</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-96 items-center justify-center rounded-lg bg-muted">
              <div className="text-center">
                <MapPin className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-lg font-semibold text-foreground">Mapa Interactivo</p>
                <p className="text-sm text-muted-foreground">
                  Integración con Google Maps o Mapbox disponible en producción
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
