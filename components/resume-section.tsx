"use client"

import { User, GraduationCap, Briefcase } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion, type Variants } from "framer-motion"

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsInView(true),
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isInView }
}

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

export function ResumeSection() {
  const { ref, isInView } = useInView()

  return (
    <motion.div
      ref={ref}
      id="resume"
      className="bg-[#252525] rounded-lg p-6"
      variants={container}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
    >
      {/* Badge */}
      <motion.div variants={fadeUp} className="mb-8">
        <span className="bg-[#c41e1e] text-white px-6 py-2 text-lg font-semibold rounded">
          Resumen
        </span>
      </motion.div>

      {/* Perfil */}
      <motion.div variants={fadeUp} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-[#c41e1e]" />
          <h2 className="text-xl font-bold text-white">Perfil</h2>
        </div>
        <p className="text-gray-300 leading-relaxed">
          Desarrollador Web Junior orientado al detalle. Dedicado y motivado por desafíos que impulsen el crecimiento,
          con facilidad para integrarme a equipos y empujar entregas concretas.
        </p>
      </motion.div>

      {/* Educación */}
      <motion.div variants={fadeUp} className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="w-5 h-5 text-[#c41e1e]" />
          <h2 className="text-xl font-bold text-white">Educación</h2>
        </div>
        <motion.ul
          variants={container}
          className="space-y-4 border-l border-gray-700 pl-4"
          aria-label="Línea de tiempo de educación"
        >
          <motion.li variants={fadeUp} className="relative">
            <span className="absolute -left-[9px] top-1 w-2 h-2 rounded-full bg-[#c41e1e]" />
            <p className="text-white font-medium">Lic. Ingeniería de Sistemas, EMI</p>
            <p className="text-[#c41e1e] text-sm">2020 – 2025</p>
          </motion.li>
          <motion.li variants={fadeUp} className="relative">
            <span className="absolute -left-[9px] top-1 w-2 h-2 rounded-full bg-[#c41e1e]" />
            <p className="text-white font-medium">Diplomado Desarrollo Web Full Stack, Univalle</p>
            <p className="text-[#c41e1e] text-sm">2025 – Actualmente</p>
          </motion.li>
        </motion.ul>
      </motion.div>

      {/* Experiencias */}
      <motion.div variants={fadeUp}>
        <div className="flex items-center gap-2 mb-4">
          <Briefcase className="w-5 h-5 text-[#c41e1e]" />
          <h2 className="text-xl font-bold text-white">Experiencias</h2>
        </div>
        <motion.ul
          variants={container}
          className="space-y-4 border-l border-gray-700 pl-4"
          aria-label="Línea de tiempo de experiencias"
        >
          <motion.li variants={fadeUp} className="relative">
            <span className="absolute -left-[9px] top-1 w-2 h-2 rounded-full bg-[#c41e1e]" />
            <p className="text-white font-medium">Voluntariado, Org. Mano a Mano</p>
            <p className="text-[#c41e1e] text-sm">Cochabamba, Bolivia</p>
          </motion.li>
          <motion.li variants={fadeUp} className="relative">
            <span className="absolute -left-[9px] top-1 w-2 h-2 rounded-full bg-[#c41e1e]" />
            <p className="text-white font-medium">Pasantía, UTIC-EMI</p>
            <p className="text-[#c41e1e] text-sm">Cochabamba, Bolivia</p>
          </motion.li>
        </motion.ul>
      </motion.div>
    </motion.div>
  )
}
