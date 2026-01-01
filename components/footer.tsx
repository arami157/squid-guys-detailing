import { Facebook, Instagram, Twitter } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
              <Image
                src="/squid-guys-logo.png"
                alt="Squid Guys Detailing Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <h3 className="text-2xl font-bold font-anton">
                <span className="text-white">Squid Guys</span> <span className="text-blue-500">Detailing</span>
              </h3>
            </div>
            <p className="text-gray-400 text-sm">Premium car detailing that makes your vehicle shine like new</p>
          </div>

          {/* Service Area */}
          <div className="text-center">
            <h4 className="text-white font-semibold mb-3">Service Area</h4>
            <p className="text-gray-400 text-sm mb-1">Greater Metro Area</p>
            <p className="text-gray-400 text-sm">Mobile & Shop Service Available</p>
            <p className="text-blue-500 font-semibold mt-3">(956) 402-1169</p>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-right">
            <h4 className="text-white font-semibold mb-3">Follow Us</h4>
            <div className="flex justify-center md:justify-end gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Squid Guys Detailing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
