"use client"

import { useState, useEffect } from "react"
import { Star, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    name: "Michael Roberts",
    company: "Roberts Construction Co.",
    text: "Sky Heights Transport has been our go-to for heavy equipment transport. Their professionalism and reliability are unmatched. Every delivery arrives on time and in perfect condition.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    company: "Pacific Distributors",
    text: "We've worked with many trucking companies, but none compare to Sky Heights. Their tracking system and customer support make logistics a breeze.",
    rating: 5,
  },
  {
    name: "David Thompson",
    company: "Thompson Manufacturing",
    text: "Outstanding service! They handled our oversized machinery with expert care. The team communicated every step of the way. Highly recommended!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 bg-card/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">What Our Clients Say</h2>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <Quote className="absolute -top-4 -left-4 w-16 h-16 text-primary/20" />

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={cn(
                "transition-all duration-500",
                index === activeIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 absolute inset-0",
              )}
            >
              <div className="text-center space-y-6">
                {/* Stars */}
                <div className="flex justify-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-xl md:text-2xl text-foreground leading-relaxed">"{testimonial.text}"</p>

                {/* Author */}
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-muted-foreground">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-all",
                index === activeIndex ? "bg-primary w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
