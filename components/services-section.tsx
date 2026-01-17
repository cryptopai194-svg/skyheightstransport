"use client"

import { useRef } from "react"
import { Truck, Package, Clock, Globe, Shield, Headphones } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Truck,
    title: "Heavy Haul Transport",
    description:
      "SkyHeightsTransport specializes in oversized and overweight cargo with experienced drivers and proper permits.",
  },
  {
    icon: Package,
    title: "Freight Shipping",
    description:
      "Reliable freight services by Sky Heights Transport for all cargo sizes. From pallets to full truckloads.",
  },
  {
    icon: Clock,
    title: "Express Delivery",
    description: "Time-critical shipments handled with priority by SkyHeightsTransport. Guaranteed delivery windows.",
  },
  {
    icon: Globe,
    title: "Nationwide Coverage",
    description: "Sky Heights Transport's extensive network covers all major routes across the country.",
  },
  {
    icon: Shield,
    title: "Secure Transport",
    description: "Fully insured cargo with real-time tracking. SkyHeightsTransport ensures your shipment's safety.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service from Sky Heights Transport. Track your shipment anytime, anywhere.",
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section id="services" ref={sectionRef} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header - Updated to include brand name */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">SkyHeightsTransport Solutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From heavy haul to express delivery, Sky Heights Transport provides end-to-end logistics services tailored
            to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  return (
    <div
      className={cn(
        "group relative bg-card border border-border rounded-xl p-6 transition-all duration-500 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        "hover:-translate-y-1",
      )}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
        <service.icon className="w-7 h-7 text-primary" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {service.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{service.description}</p>

      {/* Hover effect line */}
      <div className="absolute bottom-0 left-0 h-1 bg-primary rounded-b-xl w-0 group-hover:w-full transition-all duration-500" />
    </div>
  )
}
