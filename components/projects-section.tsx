"use client"

import { FolderGit2, ExternalLink, Github } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { motion, type Variants } from "framer-motion"

function useInView() {
  const ref = useRef<HTMLElement>(null)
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

type Project = {
  title: string
  subtitle?: string
  description: string
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const card: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
}

export function ProjectsSection() {
  const { ref, isInView } = useInView()

  const commonStack = ["Next.js", "Express.js", "PostgreSQL"]

  const projects: Project[] = [
    {
      title: "Sistema de Seguimiento de Deudas",
      subtitle: "Distribuidora de Agua Los Pinos",
      description:
        "Solución integrada para control y seguimiento de pagos con dashboard de administración.",
      technologies: commonStack,
      liveUrl: "https://sispinos-wine.vercel.app/",
      repoUrl: "https://github.com/Mau6987/SISPINOS",
    },
    {
      title: "Sistema de Entrenamiento Deportivo",
      subtitle: "Selección de Voleibol Univalle",
      description:
        "Plataforma web para gestión de entrenamientos y seguimiento de rendimiento de jugadores.",
      technologies: commonStack,
      liveUrl: "http://techvoleyunv.lat/",
      repoUrl: "https://github.com/Mau6987/jenn-front",
    },
  ]

  return (
    <section ref={ref} id="projects" className="mt-8">
      <div className="mb-6">
        <span className="bg-[#c41e1e] text-white px-6 py-2 text-lg font-semibold">Proyectos</span>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        {projects.map((project, index) => {
          const { liveUrl, repoUrl } = project
          return (
            <motion.article key={project.title + index} variants={card} className="relative group">
              {/* Toda la card abre el demo/live si existe */}
              <a
                href={liveUrl ?? repoUrl ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-[#252525] rounded-lg p-6 hover:bg-[#2a2a2a] transition-all duration-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#c41e1e]/10 focus:outline-none focus:ring-2 focus:ring-[#c41e1e]/60"
              >
                <div className="flex items-start justify-between mb-3">
                  <FolderGit2 className="w-8 h-8 text-[#c41e1e] transition-transform group-hover:scale-110" />
                  <div className="flex gap-2">
                    {repoUrl && (
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver repositorio de ${project.title}`}
                        title="Repositorio en GitHub"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded hover:bg-black/20 transition-colors"
                      >
                        <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                      </a>
                    )}
                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Abrir demo de ${project.title}`}
                        title="Ver demo"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded hover:bg-black/20 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-white font-bold text-lg mb-1 group-hover:text-[#c41e1e] transition-colors">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-[#c41e1e] text-sm mb-2">{project.subtitle}</p>
                )}
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-gray-300 bg-[#1a1a1a] px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            </motion.article>
          )
        })}
      </motion.div>
    </section>
  )
}
