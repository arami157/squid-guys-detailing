"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"

const services = [
  {
    name: "Basic Exterior Wash",
    price: 42,
    description: "Professional hand wash, tire shine, and window cleaning for a spotless exterior.",
    features: ["Hand wash and dry", "Wheel and tire cleaning", "Window and mirror shine", "Exterior trim detail"],
  },
  {
    name: "Full Interior Detail",
    price: 58,
    description: "Deep clean and conditioning of all interior surfaces, seats, and carpets.",
    features: [
      "Vacuum all surfaces",
      "Leather conditioning",
      "Dashboard and console detail",
      "Interior window cleaning",
    ],
  },
  {
    name: "Full Detail",
    price: 92,
    description: "Complete inside and out transformation with premium care and protection.",
    features: ["Complete exterior wash", "Full interior detailing", "Wax and polish protection", "Engine bay cleaning"],
    popular: true,
  },
]

export function Services() {
  const handleBookNow = (serviceValue: string) => {
    console.log("[v0] Book Now clicked, service:", serviceValue)

    const event = new CustomEvent("updateService", {
      detail: { service: serviceValue },
    })
    window.dispatchEvent(event)
    console.log("[v0] Event dispatched")

    setTimeout(() => {
      const bookingSection = document.getElementById("book")
      if (bookingSection) {
        console.log("[v0] Scrolling to booking section")
        const elementPosition = bookingSection.getBoundingClientRect().top + window.scrollY
        const offsetPosition = elementPosition - window.innerHeight / 2 + bookingSection.offsetHeight / 2

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }, 100)
  }

  return (
    <section id="services" className="py-16 px-4 bg-neutral-900 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl font-bold text-white mb-4 md:text-4xl lg:text-5xl">Our Services</h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            Professional detailing packages designed to keep your vehicle looking its absolute best
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card
              key={service.name}
              className={`relative bg-neutral-950 border-neutral-800 hover:border-blue-600 transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/20 ${
                service.popular ? "ring-2 ring-blue-600" : ""
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className="pb-4">
                <CardTitle className="text-white text-2xl">{service.name}</CardTitle>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-4xl font-bold text-blue-600">${service.price}</span>
                  <span className="text-neutral-400 text-sm">per service</span>
                </div>
                <CardDescription className="text-neutral-400 mt-3">{service.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-neutral-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Book Now Button */}
                <Button
                  onClick={() => {
                    const serviceValue =
                      service.name === "Basic Exterior Wash"
                        ? "basic"
                        : service.name === "Full Interior Detail"
                          ? "interior"
                          : "full"
                    handleBookNow(serviceValue)
                  }}
                  className={`w-full ${
                    service.popular
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-neutral-800 hover:bg-neutral-700 text-white"
                  }`}
                  size="lg"
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-neutral-400">
            All services include a satisfaction guarantee. Need a custom package?{" "}
            <a href="#contact" className="text-blue-600 hover:text-blue-500 font-semibold">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
