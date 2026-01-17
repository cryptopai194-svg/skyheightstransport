"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const fleetItems = [
  {
    name: "Semi-Trailer Trucks",
    capacity: "Up to 45,000 lbs",
    description: "Our flagship 18-wheelers for long-haul freight transportation across the country.",
    image: "/semi-trailer-truck-on-highway-professional-photo.jpg",
  },
  {
    name: "Flatbed Trailers",
    capacity: "Up to 48,000 lbs",
    description: "Perfect for oversized cargo, construction materials, and heavy machinery transport.",
    image: "/flatbed-trailer-truck-carrying-cargo-professional-.jpg",
  },
  {
    name: "Refrigerated Trucks",
    capacity: "Up to 40,000 lbs",
    description: "Temperature-controlled transport for perishable goods and sensitive cargo.",
    image: "/refrigerated-truck-reefer-trailer-professional-pho.jpg",
  },
  {
    name: "Box Trucks",
    capacity: "Up to 26,000 lbs",
    description: "Versatile enclosed trucks for regional deliveries and secure cargo transport.",
    image: "/large-box-truck-delivery-vehicle-professional-phot.jpg",
  },
]

export function FleetSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % fleetItems.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + fleetItems.length) % fleetItems.length)
  }

  return (
    <section id="fleet" className="py-24 bg-card/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div className="space-y-4">
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Fleet</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Modern & Reliable Vehicles</h2>
          </div>

          {/* Navigation */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="border-border hover:border-primary hover:text-primary bg-transparent"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="border-border hover:border-primary hover:text-primary bg-transparent"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Fleet Carousel */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-secondary">
            {fleetItems.map((item, index) => (
              <img
                key={index}
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className={cn(
                  "absolute inset-0 w-full h-full object-cover transition-all duration-700",
                  index === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105",
                )}
              />
            ))}
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            {fleetItems.map((item, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "p-6 rounded-xl cursor-pointer transition-all duration-300 border",
                  index === activeIndex
                    ? "bg-card border-primary shadow-lg shadow-primary/10"
                    : "bg-transparent border-transparent hover:bg-card/50",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      className={cn(
                        "text-xl font-semibold transition-colors",
                        index === activeIndex ? "text-primary" : "text-foreground",
                      )}
                    >
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">Capacity: {item.capacity}</p>
                  </div>
                  <span
                    className={cn(
                      "text-4xl font-bold transition-colors",
                      index === activeIndex ? "text-primary" : "text-muted-foreground/30",
                    )}
                  >
                    0{index + 1}
                  </span>
                </div>
                {index === activeIndex && (
                  <p className="text-muted-foreground mt-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
