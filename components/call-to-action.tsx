"use client"

import { Button } from "@/components/ui/button"
import { Mail, Send, MessageCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

function useInView() {
  const ref = useRef<HTMLElement>(null)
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

export function CallToAction() {
  const { ref, isInView } = useInView()

  return (
    <section
      ref={ref}
      id="contact"
      className={`mt-16 py-12 transition-all duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="bg-[#252525] rounded-lg p-8 lg:p-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl lg:text-5xl font-bold text-white italic leading-tight mb-4">
              Trabajemos juntos en tu próximo proyecto
            </h2>
            <p className="text-gray-400 mb-6">
              ¡La colaboración es clave! Unamos fuerzas y combinemos nuestras habilidades para crear algo increíble.
            </p>

            {/* Info de contacto rápida */}
            <div className="flex flex-wrap gap-4">
              <a
                href="mailto:mau6987@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-[#c41e1e] transition-colors group"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
                mau6987@gmail.com
              </a>
              <a
                href="https://wa.me/59171782708"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-300 hover:text-[#c41e1e] transition-colors group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Button
              asChild
              className="bg-[#c41e1e] hover:bg-[#a01818] text-white px-8 py-6 text-lg rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-[#c41e1e]/30"
            >
              <a href="mailto:mau6987@gmail.com">
                <Send className="w-5 h-5 mr-2" />
                Contactar
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-[#c41e1e] text-[#c41e1e] hover:bg-[#c41e1e] hover:text-white px-8 py-6 text-lg rounded-full transition-all duration-300 bg-transparent"
            >
              <a href="https://wa.me/59171782708" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
