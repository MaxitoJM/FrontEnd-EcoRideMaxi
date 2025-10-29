import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bike, Zap, MapPin, Shield, Clock, Leaf, ArrowRight, Menu, Wallet, Lock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <Bike className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EcoRide</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#como-funciona" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Cómo Funciona
            </Link>
            <Link href="#beneficios" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Beneficios
            </Link>
            <Link href="#tarifas" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Tarifas
            </Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Iniciar Sesión
            </Link>
            <Button asChild>
              <Link href="/registro">Comenzar</Link>
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menú">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4" variant="secondary">
              Movilidad Sostenible
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance text-foreground md:text-6xl">
              Muévete por la ciudad de forma ecológica
            </h1>
            <p className="mb-8 text-lg text-pretty text-muted-foreground md:text-xl leading-relaxed">
              Alquila bicicletas eléctricamente asistidas en minutos. Seguras, localizables y disponibles en múltiples
              estaciones de tu ciudad. Rápido, económico y amigable con el medio ambiente.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/registro">
                  Comenzar Ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                <Link href="#como-funciona">Ver Cómo Funciona</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="beneficios" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance text-foreground md:text-4xl">
              ¿Por qué elegir EcoRide?
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-muted-foreground leading-relaxed">
              Ofrecemos la mejor experiencia de movilidad urbana con tecnología de punta y compromiso ambiental
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Asistencia Eléctrica</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Todas nuestras bicicletas cuentan con asistencia eléctrica para que llegues más lejos sin esfuerzo
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Siempre Localizables</h3>
                <p className="text-muted-foreground leading-relaxed">
                  GPS integrado en cada bicicleta para tu seguridad y disponibilidad en tiempo real
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Disponible 24/7</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Alquila una bicicleta en cualquier momento del día, todos los días del año
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Seguras y Confiables</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Bicicletas con sistemas de seguridad avanzados, aseguradas y con mantenimiento regular
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Leaf className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Eco-Friendly</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Reduce tu huella de carbono y contribuye a un planeta más limpio
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">Bloqueo Inteligente</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Desbloquea y devuelve bicicletas con solo escanear un código QR desde tu móvil
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="bg-muted/50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance text-foreground md:text-4xl">Cómo Funciona</h2>
            <p className="mx-auto max-w-2xl text-pretty text-muted-foreground leading-relaxed">
              Comienza a usar EcoRide en solo 3 simples pasos
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Crea tu Cuenta</h3>
              <p className="text-muted-foreground leading-relaxed">
                Regístrate gratis y obtén tu wallet digital para recargar saldo cuando quieras
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">Recarga tu Wallet</h3>
              <p className="text-muted-foreground leading-relaxed">
                Agrega saldo a tu wallet con tarjeta de crédito o débito de forma segura
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">¡A Rodar!</h3>
              <p className="text-muted-foreground leading-relaxed">
                Encuentra una bici cerca, escanea el código QR y disfruta tu viaje
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="tarifas" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-balance text-foreground md:text-4xl">
              Tarifas Simples y Transparentes
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-muted-foreground leading-relaxed">
              Paga solo por lo que usas. Sin planes, sin suscripciones, sin compromisos.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <Card className="border-primary shadow-lg">
              <CardContent className="p-8 md:p-12">
                <div className="mb-8 flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                    <Wallet className="h-10 w-10 text-primary" />
                  </div>
                  <div className="text-center md:text-left">
                    <h3 className="mb-2 text-2xl font-bold text-foreground">Sistema de Wallet</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Recarga tu wallet cuando quieras y usa el saldo para tus viajes
                    </p>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card p-6">
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-foreground">$2,500</span>
                      <span className="text-muted-foreground">COP / hora</span>
                    </div>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Bicicletas eléctricamente asistidas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>GPS y localización en tiempo real</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Seguro incluido en cada viaje</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">✓</span>
                        <span>Acceso a todas las estaciones</span>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-border bg-card p-6">
                    <h4 className="mb-4 text-lg font-semibold text-foreground">Cómo Funciona tu Wallet</h4>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">1.</span>
                        <span>Recarga el monto que desees desde $5 USD</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">2.</span>
                        <span>El saldo se descuenta automáticamente por tiempo de uso</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">3.</span>
                        <span>Recibe notificaciones cuando tu saldo sea bajo</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">4.</span>
                        <span>Historial completo de transacciones y viajes</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <Button size="lg" asChild>
                    <Link href="/registro">
                      Crear Cuenta y Comenzar
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <p className="mt-4 text-sm text-muted-foreground">
                    Sin cargos mensuales • Sin compromisos • Cancela cuando quieras
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-balance md:text-4xl">¿Listo para comenzar tu viaje?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-pretty text-primary-foreground/90 leading-relaxed">
            Únete a miles de usuarios que ya disfrutan de una movilidad más sostenible y económica
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/registro">
              Crear Cuenta Gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                  <Bike className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-foreground">EcoRide</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Movilidad urbana sostenible para un futuro mejor
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-foreground">Producto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#como-funciona" className="hover:text-foreground">
                    Cómo Funciona
                  </Link>
                </li>
                <li>
                  <Link href="#tarifas" className="hover:text-foreground">
                    Tarifas
                  </Link>
                </li>
                <li>
                  <Link href="/estaciones" className="hover:text-foreground">
                    Estaciones
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-foreground">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Términos y Condiciones
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Política de Privacidad
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 EcoRide. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
