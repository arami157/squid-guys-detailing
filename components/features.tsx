import { Wrench, Eye, Truck, DollarSign } from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Wrench,
      title: "Professional Equipment",
      description:
        "We use industry-leading tools and premium products to ensure your vehicle receives the highest quality care and protection.",
    },
    {
      icon: Eye,
      title: "Attention to Detail",
      description:
        "Our experienced technicians meticulously clean every surface, ensuring no spot is missed and your car looks showroom-ready.",
    },
    {
      icon: Truck,
      title: "Mobile & Shop Service",
      description:
        "Choose the convenience of mobile detailing at your location or visit our fully-equipped shop for comprehensive service.",
    },
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description:
        "Premium detailing services at competitive prices with transparent pricing and no hidden fees. Quality doesn't have to break the bank.",
    },
  ]

  return (
    <section id="features" className="bg-black py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Why Choose <span className="text-blue-500">Squid Guys</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400 sm:text-xl">
            We're committed to delivering exceptional results and an outstanding customer experience every time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg border border-gray-800 bg-neutral-900 p-6 transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
              >
                <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-3 ring-1 ring-blue-500/20 transition-all duration-300 group-hover:bg-blue-500/20 group-hover:ring-blue-500/40">
                  <Icon className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
