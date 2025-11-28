"use client"

import Link from "next/link"
import { TigerLogo } from "./tiger-logo"
import { Download } from "lucide-react"
import { useEffect, useState } from "react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`bg-[#1a1a1a] py-4 px-6 sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? "shadow-lg shadow-black/50 bg-[#1a1a1a]/95 backdrop-blur-sm" : ""
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <TigerLogo />
        <nav className="flex items-center gap-8">
          <Link href="#" className="text-white hover:text-[#c41e1e] transition-colors font-medium">
            INICIO
          </Link>
          <Link href="#resume" className="text-white hover:text-[#c41e1e] transition-colors font-medium">
            RESUMEN
          </Link>
          <Link href="#projects" className="text-white hover:text-[#c41e1e] transition-colors font-medium">
            PROYECTOS
          </Link>
          <Link href="#contact" className="text-white hover:text-[#c41e1e] transition-colors font-medium">
            CONTACTO
          </Link>
          <a
            href="/cvs.pdf"
            download="cvs.pdf"
            className="flex items-center gap-2 bg-[#c41e1e] hover:bg-[#a01818] text-white px-4 py-2 rounded transition-colors font-medium"
          >
            <Download className="w-4 h-4" />
            CV
          </a>

        </nav>
      </div>
    </header>
  )
}
