"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  User,
  Mail,
  Phone,
  CreditCard,
  Calendar,
  MapPin,
  Clock,
  DollarSign,
  Download,
  Plus,
  Trash2,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// Datos simulados de historial de viajes
const tripHistory = [
  {
    id: "T-001",
    date: "2025-01-20",
    startStation: "Estación Centro",
    endStation: "Estación Parque",
    duration: "25 min",
    cost: 20.0,
    bikeType: "electric",
    bikeId: "BE-001",
  },
  {
    id: "T-002",
    date: "2025-01-19",
    startStation: "Estación Universidad",
    endStation: "Estación Centro",
    duration: "18 min",
    cost: 15.0,
    bikeType: "mechanical",
    bikeId: "BM-003",
  },
  {
    id: "T-003",
    date: "2025-01-18",
    startStation: "Estación Parque",
    endStation: "Estación Universidad",
    duration: "32 min",
    cost: 20.0,
    bikeType: "electric",
    bikeId: "BE-002",
  },
  {
    id: "T-004",
    date: "2025-01-17",
    startStation: "Estación Centro",
    endStation: "Estación Parque",
    duration: "15 min",
    cost: 15.0,
    bikeType: "mechanical",
    bikeId: "BM-001",
  },
]

// Datos simulados de historial de pagos
const paymentHistory = [
  { id: "P-001", date: "2025-01-20", description: "Recarga de saldo", amount: 200.0, status: "completed" },
  { id: "P-002", date: "2025-01-20", description: "Viaje T-001", amount: -20.0, status: "completed" },
  { id: "P-003", date: "2025-01-19", description: "Viaje T-002", amount: -15.0, status: "completed" },
  { id: "P-004", date: "2025-01-15", description: "Recarga de saldo", amount: 150.0, status: "completed" },
]

// Datos simulados de métodos de pago
const paymentMethods = [
  { id: "PM-001", type: "card", last4: "4242", brand: "Visa", expiry: "12/26", isDefault: true },
  { id: "PM-002", type: "card", last4: "5555", brand: "Mastercard", expiry: "08/25", isDefault: false },
]

export default function PerfilPage() {
  const [activeTab, setActiveTab] = useState("perfil")
  const { toast } = useToast()

  const handleSaveProfile = () => {
    toast({
      title: "Perfil actualizado",
      description: "Tus cambios han sido guardados exitosamente",
    })
  }

  const handleAddPaymentMethod = () => {
    toast({
      title: "Agregar método de pago",
      description: "Funcionalidad en desarrollo",
    })
  }

  const handleDeletePaymentMethod = (id: string) => {
    toast({
      title: "Método de pago eliminado",
      description: "El método de pago ha sido eliminado exitosamente",
    })
  }

  const handleDownloadReceipt = (tripId: string) => {
    toast({
      title: "Descargando recibo",
      description: `Recibo del viaje ${tripId}`,
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-balance text-foreground">Mi Perfil</h1>
          <p className="text-muted-foreground">Gestiona tu información personal y preferencias</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="perfil">Perfil</TabsTrigger>
            <TabsTrigger value="viajes">Viajes</TabsTrigger>
            <TabsTrigger value="pagos">Pagos</TabsTrigger>
          </TabsList>

          {/* Perfil Tab */}
          <TabsContent value="perfil" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información Personal</CardTitle>
                <CardDescription>Actualiza tu información de perfil</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src="/abstract-geometric-shapes.png" alt="Usuario" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">
                      Cambiar Foto
                    </Button>
                    <p className="mt-2 text-sm text-muted-foreground">JPG, PNG o GIF. Máximo 2MB.</p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre Completo</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="nombre" defaultValue="Juan Pérez" className="pl-10" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="email" type="email" defaultValue="juan@email.com" className="pl-10" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telefono">Teléfono</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="telefono" defaultValue="+52 55 1234 5678" className="pl-10" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fecha">Fecha de Nacimiento</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="fecha" type="date" defaultValue="1990-01-15" className="pl-10" />
                    </div>
                  </div>
                </div>

                <Button onClick={handleSaveProfile}>Guardar Cambios</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Estadísticas</CardTitle>
                <CardDescription>Tu actividad en EcoRide</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border border-border bg-muted/50 p-4">
                    <p className="text-sm text-muted-foreground">Total de Viajes</p>
                    <p className="text-3xl font-bold text-foreground">24</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/50 p-4">
                    <p className="text-sm text-muted-foreground">Distancia Total</p>
                    <p className="text-3xl font-bold text-foreground">48 km</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/50 p-4">
                    <p className="text-sm text-muted-foreground">CO₂ Ahorrado</p>
                    <p className="text-3xl font-bold text-foreground">12 kg</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Viajes Tab */}
          <TabsContent value="viajes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Historial de Viajes</CardTitle>
                <CardDescription>Revisa todos tus viajes anteriores</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tripHistory.map((trip) => (
                    <Card key={trip.id} className="border-border">
                      <CardContent className="p-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={trip.bikeType === "electric" ? "default" : "secondary"}>
                                {trip.bikeType === "electric" ? "Eléctrica" : "Mecánica"}
                              </Badge>
                              <span className="text-sm text-muted-foreground">{trip.bikeId}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span className="text-foreground">
                                {trip.startStation} → {trip.endStation}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                <span>{trip.date}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{trip.duration}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-2xl font-bold text-foreground">${trip.cost.toFixed(2)}</p>
                              <p className="text-xs text-muted-foreground">Costo total</p>
                            </div>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => handleDownloadReceipt(trip.id)}
                              aria-label="Descargar recibo"
                            >
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Pagos Tab */}
          <TabsContent value="pagos" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Métodos de Pago</CardTitle>
                    <CardDescription>Gestiona tus tarjetas y métodos de pago</CardDescription>
                  </div>
                  <Button onClick={handleAddPaymentMethod}>
                    <Plus className="mr-2 h-4 w-4" />
                    Agregar
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {paymentMethods.map((method) => (
                  <Card key={method.id} className="border-border">
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                          <CreditCard className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-foreground">
                              {method.brand} •••• {method.last4}
                            </p>
                            {method.isDefault && <Badge variant="secondary">Predeterminada</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">Expira {method.expiry}</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeletePaymentMethod(method.id)}
                        aria-label="Eliminar método de pago"
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Historial de Transacciones</CardTitle>
                <CardDescription>Revisa todos tus movimientos</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between border-b border-border pb-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full ${
                            payment.amount > 0 ? "bg-primary/10" : "bg-muted"
                          }`}
                        >
                          <DollarSign
                            className={`h-5 w-5 ${payment.amount > 0 ? "text-primary" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{payment.description}</p>
                          <p className="text-sm text-muted-foreground">{payment.date}</p>
                        </div>
                      </div>
                      <p className={`text-lg font-semibold ${payment.amount > 0 ? "text-primary" : "text-foreground"}`}>
                        {payment.amount > 0 ? "+" : ""}${Math.abs(payment.amount).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
