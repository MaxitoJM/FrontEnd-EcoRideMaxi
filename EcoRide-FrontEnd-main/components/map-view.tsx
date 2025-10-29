"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin } from "lucide-react"

interface Station {
  id: number
  name: string
  address: string
  lat: number
  lng: number
  available: number
  total: number
}

interface MapViewProps {
  stations: Station[]
  selectedStation: number | null
  onStationSelect: (id: number) => void
}

export function MapView({ stations, selectedStation, onStationSelect }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])

  useEffect(() => {
    // Cargar Leaflet dinámicamente solo en el cliente
    if (typeof window !== "undefined" && !mapLoaded) {
      const loadLeaflet = async () => {
        // Cargar CSS de Leaflet
        const link = document.createElement("link")
        link.rel = "stylesheet"
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        document.head.appendChild(link)

        // Cargar JS de Leaflet
        const script = document.createElement("script")
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
        script.async = true
        script.onload = () => {
          setMapLoaded(true)
        }
        document.head.appendChild(script)
      }

      loadLeaflet()
    }
  }, [mapLoaded])

  useEffect(() => {
    if (!mapLoaded || !mapRef.current || mapInstanceRef.current) return

    // @ts-ignore - Leaflet se carga dinámicamente
    const L = window.L

    const isMobile = window.innerWidth < 640
    const initialZoom = isMobile ? 12 : 13

    // Inicializar mapa centrado en Bogotá
    const map = L.map(mapRef.current, {
      zoomControl: true,
      scrollWheelZoom: true,
      touchZoom: true,
      dragging: true,
    }).setView([4.6097, -74.0817], initialZoom)

    // Agregar capa de OpenStreetMap
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    mapInstanceRef.current = map

    setTimeout(() => {
      map.invalidateSize()
    }, 100)

    // Agregar marcadores para cada estación
    stations.forEach((station) => {
      const markerSize = isMobile ? 32 : 40
      const iconSize = isMobile ? 16 : 20

      const icon = L.divIcon({
        className: "custom-marker",
        html: `
          <div class="flex flex-col items-center">
            <div class="flex items-center justify-center rounded-full ${
              selectedStation === station.id ? "bg-primary" : "bg-green-600"
            } shadow-lg transition-all" style="width: ${markerSize}px; height: ${markerSize}px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [markerSize, markerSize],
        iconAnchor: [markerSize / 2, markerSize],
      })

      const marker = L.marker([station.lat, station.lng], { icon })
        .addTo(map)
        .bindPopup(
          `
          <div class="p-2 min-w-[200px]">
            <h3 class="font-semibold text-sm">${station.name}</h3>
            <p class="text-xs text-gray-600 mt-1">${station.address}</p>
            <div class="mt-2 flex items-center gap-2 text-xs">
              <span class="font-medium">${station.available}/${station.total}</span>
              <span class="text-gray-500">disponibles</span>
            </div>
          </div>
        `,
          {
            maxWidth: 250,
            className: "custom-popup",
          },
        )
        .on("click", () => {
          onStationSelect(station.id)
        })

      markersRef.current.push(marker)
    })

    const handleResize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize()
      }
    }

    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [mapLoaded, stations])

  // Actualizar marcadores cuando cambia la selección
  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return

    // @ts-ignore
    const L = window.L
    const isMobile = window.innerWidth < 640
    const markerSize = isMobile ? 32 : 40
    const iconSize = isMobile ? 16 : 20

    // Actualizar estilos de marcadores
    markersRef.current.forEach((marker, index) => {
      const station = stations[index]
      const icon = L.divIcon({
        className: "custom-marker",
        html: `
          <div class="flex flex-col items-center">
            <div class="flex items-center justify-center rounded-full ${
              selectedStation === station.id ? "bg-primary" : "bg-green-600"
            } shadow-lg transition-all" style="width: ${markerSize}px; height: ${markerSize}px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [markerSize, markerSize],
        iconAnchor: [markerSize / 2, markerSize],
      })
      marker.setIcon(icon)

      // Centrar mapa en estación seleccionada
      if (selectedStation === station.id) {
        const zoomLevel = isMobile ? 14 : 15
        mapInstanceRef.current.setView([station.lat, station.lng], zoomLevel, { animate: true })
      }
    })
  }, [selectedStation, mapLoaded, stations])

  if (!mapLoaded) {
    return (
      <div className="flex h-[250px] items-center justify-center rounded-lg bg-muted sm:h-[350px] md:h-[400px] lg:h-[500px]">
        <div className="text-center">
          <MapPin className="mx-auto h-8 w-8 animate-pulse text-muted-foreground sm:h-12 sm:w-12" />
          <p className="mt-2 text-xs text-muted-foreground sm:text-sm">Cargando mapa...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={mapRef}
      className="h-[250px] w-full rounded-lg sm:h-[350px] md:h-[400px] lg:h-[500px]"
      style={{ touchAction: "pan-y pinch-zoom" }}
    />
  )
}
