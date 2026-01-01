"use client"

import { useState } from "react"
import Image from "next/image"

const galleryItems = [
  {
    id: 1,
    before: "/dirty-car-exterior-before-detailing.jpg",
    after: "/images/car-after.png",
    title: "Exterior Restoration",
    description: "Full paint correction and ceramic coating",
  },
  {
    id: 2,
    before: "/dirty-car-interior.png",
    after: "/pristine-clean-car-interior-after-detailing.jpg",
    title: "Interior Deep Clean",
    description: "Complete interior detailing and sanitization",
  },
  {
    id: 3,
    before: "/oxidized-car-headlights-before-restoration.jpg",
    after: "/crystal-clear-car-headlights-after-restoration.jpg",
    title: "Headlight Restoration",
    description: "Professional headlight polishing and sealing",
  },
  {
    id: 4,
    before: "/stained-car-seats-before-cleaning.jpg",
    after: "/spotless-car-seats-after-professional-cleaning.jpg",
    title: "Upholstery Revival",
    description: "Deep fabric and leather cleaning",
  },
  {
    id: 5,
    before: "/scratched-car-paint-before-detailing.jpg",
    after: "/flawless-glossy-car-paint-after-detailing.jpg",
    title: "Paint Correction",
    description: "Scratch removal and polish",
  },
  {
    id: 6,
    before: "/dusty-car-dashboard-before-cleaning.jpg",
    after: "/pristine-car-dashboard-after-detailing.jpg",
    title: "Dashboard Detailing",
    description: "Interior surfaces cleaned and protected",
  },
]

export function Gallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Work Speaks for Itself</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            See the stunning transformations we deliver with every detail. Before and after results that showcase our
            commitment to excellence.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg bg-gray-900 border border-gray-800 hover:border-blue-500 transition-all duration-300"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* Before Image */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    hoveredId === item.id ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <Image
                    src={item.before || "/placeholder.svg"}
                    alt={`${item.title} - Before`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-black/80 text-white text-sm font-semibold px-3 py-1 rounded">
                    BEFORE
                  </div>
                </div>

                {/* After Image */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    hoveredId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={item.after || "/placeholder.svg"}
                    alt={`${item.title} - After`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded">
                    AFTER
                  </div>
                </div>

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${
                    hoveredId === item.id ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>

              {/* Card Content */}
              <div className="p-5 bg-gray-900">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>

              {/* Hover Effect Border Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 rounded-lg shadow-[0_0_30px_rgba(59,130,246,0.5)]" />
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-lg transition-all duration-300 border border-gray-700 hover:border-blue-500">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  )
}
