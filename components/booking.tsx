"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Calendar, Send } from "lucide-react"

export function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    service: "",
    date: "",
    message: "",
  })

  useEffect(() => {
    const handleServiceUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ service: string }>
      console.log("[v0] Service update event received:", customEvent.detail.service)
      setFormData((prev) => ({
        ...prev,
        service: customEvent.detail.service,
      }))
    }

    window.addEventListener("updateService", handleServiceUpdate)
    console.log("[v0] Event listener added")

    return () => {
      window.removeEventListener("updateService", handleServiceUpdate)
      console.log("[v0] Event listener removed")
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking submitted:", formData)
    // Handle form submission
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="book" className="bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Book Your <span className="text-blue-500">Detail</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Fill out the form below and we'll get back to you within 24 hours to confirm your appointment.
          </p>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="bg-neutral-900 rounded-lg p-6 sm:p-8 border border-neutral-800">
          <div className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Full Name <span className="text-blue-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="John Smith"
              />
            </div>

            {/* Contact Field */}
            <div>
              <label htmlFor="contact" className="block text-sm font-medium text-gray-300 mb-2">
                Phone or Email <span className="text-blue-500">*</span>
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                required
                value={formData.contact}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="(555) 123-4567 or email@example.com"
              />
            </div>

            {/* Service Selection */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                Select Service <span className="text-blue-500">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
              >
                <option value="">Choose a service...</option>
                <option value="basic">Basic Exterior Wash - $42</option>
                <option value="interior">Full Interior Detail - $58</option>
                <option value="full">Full Detail - $92</option>
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
                Preferred Date <span className="text-blue-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Any specific concerns or requests? Location for mobile service?"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
            >
              <Send className="w-5 h-5" />
              Book Appointment
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Prefer to call? Reach us at{" "}
            <a href="tel:956-402-1169" className="text-blue-500 hover:text-blue-400 transition-colors">
              (956) 402-1169
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
