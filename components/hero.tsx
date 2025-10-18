"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"
import PhotoAlbum from "./photo-album"

interface HeroProps {
  language: Language
}

export default function Hero({ language }: HeroProps) {
  const content = {
    en: {
      title: "Full Stack Developer",
      subtitle:
        "Specialized in MERN Stack with expertise in AI integration. I build intelligent, scalable web applications that solve real-world problems.",
      cta: "Get in Touch",
      viewWork: "View My Work",
      downloadCV: "Download CV",
    },
    fr: {
      title: "Développeur Full Stack",
      subtitle:
        "Spécialisé dans la pile MERN avec expertise en intégration IA. Je crée des applications web intelligentes et évolutives qui résolvent des problèmes réels.",
      cta: "Me Contacter",
      viewWork: "Voir Mon Travail",
      downloadCV: "Télécharger CV",
    },
  }

  const text = content[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.4 },
    },
  }

  return (
    <section className="py-20 md:py-32 space-y-6">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight text-balance bg-gradient-to-r from-foreground via-accent to-purple-500 bg-clip-text text-transparent"
          >
            {text.title}
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            {text.subtitle}
          </motion.p>
        </motion.div>

        <motion.div variants={imageVariants} initial="hidden" animate="visible" className="relative w-full">
          <PhotoAlbum language={language} />
        </motion.div>
      </div>

      <motion.div
        className="flex flex-wrap gap-4 pt-4"
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
      >
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-accent to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          {text.cta}
        </motion.a>
        <motion.a
          href="#projects"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 border border-accent rounded-lg font-medium hover:bg-accent/10 transition-colors"
        >
          {text.viewWork}
        </motion.a>
        <motion.a
          href="/AYMANE NAJI (7).pdf"
          download="AYMANE NAJI CV.pdf"
          whileHover={{ scale: 1.05, boxShadow: "0 10px 20px -5px rgba(168, 85, 247, 0.3)" }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          {text.downloadCV}
        </motion.a>
      </motion.div>

      <motion.div
        className="pt-8 flex gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.a
          href="https://github.com/Aymane-Naji"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="text-muted-foreground hover:text-accent transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </motion.a>
        <motion.a
          href="https://linkedin.com/in/aymane-naji"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.2, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="text-muted-foreground hover:text-accent transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.05-8.736 0-9.646h3.554v1.348c.42-.648 1.36-1.573 3.322-1.573 2.429 0 4.251 1.574 4.251 4.963v5.908zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.957.77-1.715 1.958-1.715 1.187 0 1.927.758 1.927 1.715 0 .953-.74 1.715-1.97 1.715zm1.946 11.597H3.392V9.806h3.891v10.646zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
          </svg>
        </motion.a>
        <motion.a
          href="mailto:najiaymane4@gmail.com"
          whileHover={{ scale: 1.2, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="text-muted-foreground hover:text-accent transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  )
}
