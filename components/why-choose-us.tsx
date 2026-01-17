"use client"

import { CheckCircle, TrendingUp, Users, Award } from "lucide-react"

const reasons = [
  {
    icon: CheckCircle,
    title: "Proven Track Record",
    description: "Years of experience delivering excellence in transportation at SkyHeightsTransport.",
  },
  {
    icon: TrendingUp,
    title: "Competitive Rates",
    description: "Transparent pricing with no hidden fees. Sky Heights Transport offers the best value.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Professional drivers and logistics specialists dedicated to your cargo's safety.",
  },
  {
    icon: Award,
    title: "Industry Certified",
    description: "SkyHeightsTransport is fully licensed, insured, and compliant with all regulations.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content - Updated headings and text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Why SkyHeightsTransport?</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                At <strong className="text-foreground">Sky Heights Transport</strong>, we understand that your cargo is
                more than just freight—it's the lifeblood of your business. That's why we go above and beyond to ensure
                every delivery meets the highest standards.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <reason.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            <div className="aspect-square relative">
              {/* Main image */}
              <div className="absolute inset-8 rounded-2xl overflow-hidden">
                <img
                  src="/professional-truck-driver-standing-next-to-big-tru.jpg"
                  alt="Sky Heights Transport professional driver"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-primary rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-primary rounded-br-3xl" />

              {/* Floating stats card */}
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">15+</p>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
