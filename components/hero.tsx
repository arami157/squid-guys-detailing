import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[calc(100vh-4rem)] flex items-center bg-black">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80 z-10" />
        <Image
          src="/luxury-car-detailed-interior-and-exterior-close-up.jpg"
          alt="Luxury detailed car"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-3xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight text-balance">
            PREMIUM CAR DETAILING THAT BRINGS THE <span className="text-blue-500">SHINE</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
            Professional automotive detailing services that restore, protect, and enhance your vehicle's appearance. We
            deliver showroom quality results with meticulous attention to every detail.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-6 h-auto group"
            >
              Book Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-black font-bold text-lg px-8 py-6 h-auto bg-transparent"
            >
              View Services
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-8 max-w-xl">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-blue-500 mb-1">—</div>
              <div className="text-sm text-gray-400 font-medium">Cars Detailed</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-blue-500 mb-1">—</div>
              <div className="text-sm text-gray-400 font-medium">Rating</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-blue-500 mb-1">—</div>
              <div className="text-sm text-gray-400 font-medium">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
