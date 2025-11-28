"use client"

import { Languages, Users, Code, Github } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion, type Variants } from "framer-motion"

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsInView(true),
      { threshold: 0.15 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isInView }
}

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

export function SkillsSidebar() {
  const { ref, isInView } = useInView()

  return (
    <motion.div
      ref={ref}
      className="bg-[#252525] rounded-lg p-6 space-y-8"
      variants={container}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
    >
      {/* Idiomas */}
      <motion.div variants={item}>
        <div className="flex items-center gap-2 mb-3">
          <Languages className="w-5 h-5 text-[#c41e1e]" />
          <h3 className="text-lg font-bold text-white">Idiomas</h3>
        </div>
        <motion.div className="space-y-1 text-gray-300" variants={container} initial={false} animate="show">
          {["Español - Nativo", "Inglés - Intermedio"].map((t) => (
            <motion.p key={t} variants={item}>
              {t}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>

      {/* Habilidades Blandas */}
      <motion.div variants={item}>
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-5 h-5 text-[#c41e1e]" />
          <h3 className="text-lg font-bold text-white">Habilidades Blandas</h3>
        </div>
        <motion.div className="space-y-1 text-gray-300" variants={container} initial={false} animate="show">
          {[
            "Trabajo en equipo",
            "Resolución de problemas",
            "Adaptabilidad",
          ].map((t) => (
            <motion.p key={t} variants={item}>
              {t}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>

      {/* Habilidades Técnicas */}
      <motion.div variants={item}>
        <div className="flex items-center gap-2 mb-3">
          <Code className="w-5 h-5 text-[#c41e1e]" />
          <h3 className="text-lg font-bold text-white">Habilidades Técnicas</h3>
        </div>
        <motion.div className="space-y-1 text-gray-300" variants={container} initial={false} animate="show">
          {[
            "React, Next.js",
            "Node.js, Express.js",
            "PostgreSQL, MongoDB",
            "Docker, AWS",
          ].map((t) => (
            <motion.p key={t} variants={item}>
              {t}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>

      {/* GitHub */}
      <motion.div variants={item}>
        <div className="flex items-center gap-2 mb-3">
          <Github className="w-5 h-5 text-[#c41e1e]" />
          <h3 className="text-lg font-bold text-white">GitHub</h3>
        </div>
        <motion.a
          href="https://github.com/Mau6987"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-gray-300 hover:text-white transition-colors"
          variants={item}
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          github.com/Mau6987
        </motion.a>
      </motion.div>
    </motion.div>
  )
}
