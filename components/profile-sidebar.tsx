"use client"

import Image from "next/image"
import { Mail, Phone, MapPin } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, isInView }
}

export function ProfileSidebar() {
  const { ref, isInView } = useInView()

  return (
    <div
      ref={ref}
      className={`bg-[#252525] rounded-lg p-6 transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Profile Image con animación */}
      <div className="flex justify-center mb-6">
        <div
          className={`relative w-48 h-48 transition-all duration-1000 delay-300 ${isInView ? "scale-100" : "scale-75"}`}
        >
          <div className="absolute inset-0 rounded-full bg-[#c41e1e]" />
          <Image src="/images/image.png" alt="Mauricio Arcani" fill className="object-cover rounded-full object-top" />
        </div>
      </div>

      {/* Name and Title */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-white mb-3">Mauricio Arcani</h1>
        <span className="inline-block bg-[#1a1a1a] text-white px-4 py-2 rounded-full text-sm border border-gray-600">
          Desarrollador Web Junior
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-start gap-3 group cursor-pointer">
          <Mail className="w-5 h-5 text-[#c41e1e] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
          <div>
            <p className="text-gray-400 text-sm">CORREO</p>
            <p className="text-white text-sm group-hover:text-[#c41e1e] transition-colors">mau6987@gmail.com</p>
          </div>
        </div>

        <div className="flex items-start gap-3 group cursor-pointer">
          <Phone className="w-5 h-5 text-[#c41e1e] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
          <div>
            <p className="text-gray-400 text-sm">TELÉFONO</p>
            <p className="text-white text-sm group-hover:text-[#c41e1e] transition-colors">71782708</p>
          </div>
        </div>

        <div className="flex items-start gap-3 group cursor-pointer">
          <MapPin className="w-5 h-5 text-[#c41e1e] mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
          <div>
            <p className="text-gray-400 text-sm">UBICACIÓN</p>
            <p className="text-white text-sm group-hover:text-[#c41e1e] transition-colors">Bolivia</p>
          </div>
        </div>
      </div>
    </div>
  )
}
