"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Clock, Shield } from "lucide-react"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { left, top, width, height } = container.getBoundingClientRect()
      const x = (clientX - left) / width - 0.5
      const y = (clientY - top) / height - 0.5

      container.style.setProperty("--mouse-x", `${x * 20}px`)
      container.style.setProperty("--mouse-y", `${y * 20}px`)
    }

    container.addEventListener("mousemove", handleMouseMove)
    return () => container.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

        {/* Animated road lines */}
        <div className="absolute bottom-0 left-0 right-0 h-2 overflow-hidden">
          <div className="h-full flex gap-8 animate-road-lines">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="w-20 h-full bg-primary/50 rounded-full" />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-secondary/50 backdrop-blur-sm border border-border rounded-full px-4 py-2 text-sm">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-muted-foreground">SkyHeightsTransport.com</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
              <span className="text-primary">Sky Heights</span>
              <br />
              <span className="text-foreground">Transport</span>
              <br />
              <span className="text-muted-foreground text-4xl md:text-5xl">Moving Forward</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              <strong className="text-foreground">SkyHeightsTransport</strong> delivers excellence in heavy trucking
              services. With our fleet of modern big trucks, we ensure your cargo reaches its destination safely and on
              time, every time.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/25 transition-all hover:shadow-primary/40 hover:scale-105 group"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-secondary font-semibold px-8 bg-transparent"
              >
                View Our Fleet
              </Button>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 pt-4">
              {[
                { icon: MapPin, text: "50+ Routes" },
                { icon: Clock, text: "24/7 Service" },
                { icon: Shield, text: "Fully Insured" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-muted-foreground">
                  <item.icon className="h-5 w-5 text-primary" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Truck Illustration */}
          <div className="relative hidden lg:block">
            <div
              className="relative animate-float"
              style={{
                transform: "translate(var(--mouse-x, 0), var(--mouse-y, 0))",
                transition: "transform 0.3s ease-out",
              }}
            >
              {/* Wireframe Truck SVG */}
              <svg viewBox="0 0 400 200" className="w-full h-auto" fill="none" stroke="currentColor">
                {/* Truck Container */}
                <rect x="120" y="40" width="200" height="100" className="stroke-primary" strokeWidth="2" rx="4" />
                {/* Container Lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1={160 + i * 40}
                    y1="40"
                    x2={160 + i * 40}
                    y2="140"
                    className="stroke-primary/40"
                    strokeWidth="1"
                  />
                ))}
                {/* Cabin */}
                <path
                  d="M40 70 L120 70 L120 140 L40 140 L40 100 L80 70 Z"
                  className="stroke-primary"
                  strokeWidth="2"
                  fill="none"
                />
                {/* Window */}
                <path d="M50 75 L75 75 L50 95 Z" className="stroke-primary/60" strokeWidth="1.5" fill="none" />
                {/* Wheels */}
                <circle cx="80" cy="150" r="20" className="stroke-primary" strokeWidth="2" />
                <circle cx="80" cy="150" r="10" className="stroke-primary/50" strokeWidth="1" />
                <circle cx="260" cy="150" r="20" className="stroke-primary" strokeWidth="2" />
                <circle cx="260" cy="150" r="10" className="stroke-primary/50" strokeWidth="1" />
                <circle cx="300" cy="150" r="20" className="stroke-primary" strokeWidth="2" />
                <circle cx="300" cy="150" r="10" className="stroke-primary/50" strokeWidth="1" />
                {/* Road */}
                <line x1="0" y1="170" x2="400" y2="170" className="stroke-primary/30" strokeWidth="2" />
                {/* Glow effects */}
                <circle cx="80" cy="150" r="25" className="stroke-primary/20" strokeWidth="8" />
                <circle cx="260" cy="150" r="25" className="stroke-primary/20" strokeWidth="8" />
                <circle cx="300" cy="150" r="25" className="stroke-primary/20" strokeWidth="8" />
              </svg>

              {/* Floating Labels */}
              <div className="absolute top-8 right-8 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 animate-pulse">
                <p className="text-xs text-muted-foreground">Sky Heights</p>
                <p className="text-sm font-semibold text-foreground">Excellence</p>
              </div>
              <div className="absolute bottom-16 right-4 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 animate-pulse delay-500">
                <p className="text-xs text-muted-foreground">Nationwide</p>
                <p className="text-sm font-semibold text-foreground">Coverage</p>
              </div>
              <div className="absolute top-1/2 right-0 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 animate-pulse delay-1000">
                <p className="text-xs text-muted-foreground">On-Time</p>
                <p className="text-sm font-semibold text-foreground">Delivery</p>
              </div>
            </div>

            {/* Glowing lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
              <path
                d="M0 250 Q100 200 200 220 T400 200"
                fill="none"
                stroke="url(#gradient1)"
                strokeWidth="3"
                className="animate-glow"
              />
              <path
                d="M0 260 Q150 230 250 240 T400 220"
                fill="none"
                stroke="url(#gradient2)"
                strokeWidth="2"
                className="animate-glow delay-500"
              />
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="hsl(30 70% 50%)" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-muted-foreground">Scroll</span>
        <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
