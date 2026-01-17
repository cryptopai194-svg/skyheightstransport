"use client"

import { useState } from "react"
import { Play, X, ChevronLeft, ChevronRight, Images, Video } from "lucide-react"
import { cn } from "@/lib/utils"

const galleryItems = [
  {
    type: "image" as const,
    src: "/large-semi-truck-on-highway-at-sunset-professional.jpg",
    title: "Heavy Haul Fleet",
    description: "Our flagship heavy haul trucks ready for cross-country transport",
  },
  {
    type: "image" as const,
    src: "/fleet-of-big-trucks-parked-at-warehouse-profession.jpg",
    title: "Sky Heights Fleet",
    description: "Our extensive fleet parked at our main logistics hub",
  },
  {
    type: "video" as const,
    src: "/truck-driving-on-mountain-road-cinematic.jpg",
    videoUrl: "#",
    title: "On The Road",
    description: "Watch our trucks navigate challenging routes with precision",
  },
  {
    type: "image" as const,
    src: "/flatbed-truck-carrying-heavy-machinery-industrial.jpg",
    title: "Heavy Equipment Transport",
    description: "Specialized flatbed for oversized cargo and machinery",
  },
  {
    type: "image" as const,
    src: "/truck-driver-shaking-hands-with-client-professiona.jpg",
    title: "Customer First",
    description: "Building lasting relationships with every delivery",
  },
  {
    type: "video" as const,
    src: "/loading-dock-trucks-warehouse-logistics.jpg",
    videoUrl: "#",
    title: "Loading Operations",
    description: "Efficient loading procedures at Sky Heights Transport facilities",
  },
  {
    type: "image" as const,
    src: "/red-semi-truck-front-view-powerful.jpg",
    title: "Power & Reliability",
    description: "Modern trucks built for performance and durability",
  },
  {
    type: "image" as const,
    src: "/truck-convoy-on-interstate-highway-aerial-view.jpg",
    title: "Convoy Operations",
    description: "Coordinated fleet movements for large-scale deliveries",
  },
]

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [filter, setFilter] = useState<"all" | "image" | "video">("all")

  const filteredItems = galleryItems.filter((item) => filter === "all" || item.type === filter)

  const openLightbox = (index: number) => {
    setSelectedItem(index)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setSelectedItem(null)
    document.body.style.overflow = "auto"
  }

  const navigateLightbox = (direction: "prev" | "next") => {
    if (selectedItem === null) return
    const newIndex =
      direction === "prev"
        ? (selectedItem - 1 + filteredItems.length) % filteredItems.length
        : (selectedItem + 1) % filteredItems.length
    setSelectedItem(newIndex)
  }

  return (
    <section id="gallery" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Gallery</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Sky Heights Transport in Action
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Take a look at our fleet, operations, and the dedication that makes Sky Heights Transport your trusted
            logistics partner.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-10">
          {[
            { key: "all", label: "All", icon: null },
            { key: "image", label: "Photos", icon: Images },
            { key: "video", label: "Videos", icon: Video },
          ].map((btn) => (
            <button
              key={btn.key}
              onClick={() => setFilter(btn.key as typeof filter)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300",
                filter === btn.key
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground",
              )}
            >
              {btn.icon && <btn.icon className="w-4 h-4" />}
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className={cn(
                "group relative rounded-xl overflow-hidden cursor-pointer",
                "transition-all duration-500 hover:shadow-xl hover:shadow-primary/10",
                index === 0 || index === 5 ? "sm:col-span-2 sm:row-span-2" : "",
              )}
              onClick={() => openLightbox(index)}
            >
              <div className={cn("relative", index === 0 || index === 5 ? "aspect-square" : "aspect-video")}>
                <img
                  src={item.src || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Video Play Button */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center shadow-lg shadow-primary/50 transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-7 h-7 text-primary-foreground ml-1" />
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-foreground font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                </div>

                {/* Type Badge */}
                <div className="absolute top-3 right-3 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                  {item.type === "video" ? "Video" : "Photo"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedItem !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors z-10"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          {/* Navigation */}
          <button
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox("prev")
            }}
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              navigateLightbox("next")
            }}
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          {/* Content */}
          <div className="max-w-5xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-video rounded-2xl overflow-hidden">
              {filteredItems[selectedItem].type === "video" ? (
                <div className="w-full h-full bg-secondary flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-primary/90 transition-colors">
                      <Play className="w-10 h-10 text-primary-foreground ml-1" />
                    </div>
                    <p className="text-muted-foreground">Click to play video</p>
                  </div>
                </div>
              ) : (
                <img
                  src={filteredItems[selectedItem].src || "/placeholder.svg"}
                  alt={filteredItems[selectedItem].title}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-2xl font-bold text-foreground">{filteredItems[selectedItem].title}</h3>
              <p className="text-muted-foreground mt-2">{filteredItems[selectedItem].description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
