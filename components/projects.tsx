"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"

interface ProjectsProps {
  language: Language
}

export default function Projects({ language }: ProjectsProps) {
  const content = {
    en: {
      title: "Featured Projects",
      projects: [
        {
          title: "TradeWay",
          description: "Facilitates trading for beginners with courses and AI predictions.",
          technologies: ["React.js", "SQL", "Node.js", "Express.js", "Ollama"],
          period: "05/2025",
          link: "https://github.com/Aymane-Naji/TradeWay",
        },
        {
          title: "JobFinder",
          description: "Facilitates job search - Apply for positions and recruit talent.",
          technologies: ["React.js", "CSS", "Figma"],
          period: "01/2025",
          link: "https://github.com/Aymane-Naji/JobFinder",
        },
        {
          title: "Car Rental Management System",
          description: "Comprehensive system for managing car rental agencies.",
          technologies: ["Python", "Tkinter", "SQL", "Figma"],
          period: "04/2024",
          link: "https://github.com/Aymane-Naji/Projet-Location-des-Voitures",
        },
        {
          title: "LesDS Pastry Shop",
          description: "Professional website for a pastry shop.",
          technologies: ["HTML", "CSS", "Bootstrap"],
          period: "12/2023",
          link: "https://github.com/Aymane-Naji/LesDS",
        },
      ],
    },
    fr: {
      title: "Projets Vedettes",
      projects: [
        {
          title: "TradeWay",
          description: "Facilite le Trading pour les débutants avec des cours et des prédictions IA.",
          technologies: ["React.js", "SQL", "Node.js", "Express.js", "Ollama"],
          period: "05/2025",
          link: "https://github.com/Aymane-Naji/TradeWay",
        },
        {
          title: "JobFinder",
          description: "Facilite la recherche d'emploi - Postuler et recruter des talents.",
          technologies: ["React.js", "CSS", "Figma"],
          period: "01/2025",
          link: "https://github.com/Aymane-Naji/JobFinder",
        },
        {
          title: "Système de Gestion de Location de Voitures",
          description: "Système complet pour gérer les agences de location de voitures.",
          technologies: ["Python", "Tkinter", "SQL", "Figma"],
          period: "04/2024",
          link: "https://github.com/Aymane-Naji/Projet-Location-des-Voitures",
        },
        {
          title: "Pâtisserie LesDS",
          description: "Site web professionnel pour une pâtisserie.",
          technologies: ["HTML", "CSS", "Bootstrap"],
          period: "12/2023",
          link: "https://github.com/Aymane-Naji/LesDS",
        },
      ],
    },
  }

  const text = content[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section className="space-y-8">
      <motion.div
        className="space-y-2"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold">{text.title}</h2>
        <motion.div
          className="w-12 h-1 bg-gradient-to-r from-accent to-purple-500 rounded-full"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </motion.div>

      <motion.div
        className="grid md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ y: -12, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
            whileTap={{ scale: 0.98 }}
            className="group relative border border-border/50 rounded-xl p-6 bg-gradient-to-br from-muted/30 to-muted/10 hover:border-accent/50 transition-all duration-300 overflow-hidden cursor-pointer"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-accent/10 via-purple-500/5 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <motion.span
                  className="text-xs text-muted-foreground whitespace-nowrap ml-2 px-3 py-1 bg-gradient-to-r from-accent/20 to-purple-500/20 rounded-full border border-accent/30"
                  whileHover={{ scale: 1.1, y: -2 }}
                >
                  {project.period}
                </motion.span>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

              <motion.div
                className="flex flex-wrap gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {project.technologies.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.15, y: -3 }}
                    className="text-xs px-3 py-1 bg-gradient-to-r from-accent/20 to-purple-500/20 text-accent rounded-full border border-accent/30 hover:border-accent/60 transition-all duration-200"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  )
}
