"use client"

import { Instagram, Facebook, Linkedin, Github } from "lucide-react"
import { TigerLogo } from "./tiger-logo"

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] border-t border-gray-800 py-6 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <TigerLogo />

        <p className="text-gray-500 text-sm">© 2025 Mauricio Arcani. Todos los derechos reservados.</p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Mau6987"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#c41e1e] transition-all duration-300 hover:scale-110"
            aria-label="GitHub"
            title="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>

          <a
            href="https://www.instagram.com/arcani_jmauricio/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#c41e1e] transition-all duration-300 hover:scale-110"
            aria-label="Instagram"
            title="Instagram"
          >
            <Instagram className="w-6 h-6" />
          </a>

          <a
            href="https://www.facebook.com/mauricio.arcani.14?locale=es_LA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#c41e1e] transition-all duration-300 hover:scale-110"
            aria-label="Facebook"
            title="Facebook"
          >
            <Facebook className="w-6 h-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/mauricio-arcani-745353265"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#c41e1e] transition-all duration-300 hover:scale-110"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  )
}
