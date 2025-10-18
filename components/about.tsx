"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"

interface AboutProps {
  language: Language
}

export default function About({ language }: AboutProps) {
  const content = {
    en: {
      title: "About",
      paragraphs: [
        "I'm a Full Stack Developer with a DTS (Diplôme de Technicien Spécialisé) in Digital Development. Passionate about web technologies and innovation, I specialize in building intelligent applications using the MERN Stack (MongoDB, Express.js, React, Node.js).",
        "My expertise extends to AI integration, where I leverage Large Language Models (LLMs) to create smarter, more interactive applications. I'm currently pursuing a Licence d'État en Génie Informatique at High Tech while working as a Full Stack Developer at OCP - Centre R&D.",
        "I'm fluent in multiple languages (Arabic, French, English, and Beginner Mandarin), which reflects my international experience and adaptability. I'm disciplined, creative, and versatile—qualities that drive me to deliver high-quality solutions.",
      ],
      qualities: [
        { label: "Flexible", icon: "⚡" },
        { label: "Disciplined", icon: "🎯" },
        { label: "Polyvalent", icon: "🔄" },
        { label: "Creative", icon: "✨" },
      ],
    },
    fr: {
      title: "À Propos",
      paragraphs: [
        "Je suis un développeur Full Stack avec un DTS (Diplôme de Technicien Spécialisé) en Développement Digital. Passionné par les technologies web et l'innovation, je me spécialise dans la création d'applications intelligentes utilisant la pile MERN (MongoDB, Express.js, React, Node.js).",
        "Mon expertise s'étend à l'intégration de l'IA, où j'exploite les grands modèles de langage (LLMs) pour créer des applications plus intelligentes et interactives. Je poursuivs actuellement une Licence d'État en Génie Informatique à High Tech tout en travaillant comme développeur Full Stack chez OCP - Centre R&D.",
        "Je suis courant en plusieurs langues (arabe, français, anglais et mandarin débutant), ce qui reflète mon expérience internationale et mon adaptabilité. Je suis discipliné, créatif et polyvalent—des qualités qui me poussent à fournir des solutions de haute qualité.",
      ],
      qualities: [
        { label: "Flexible", icon: "⚡" },
        { label: "Discipliné", icon: "🎯" },
        { label: "Polyvalent", icon: "🔄" },
        { label: "Créatif", icon: "✨" },
      ],
    },
  }

  const text = content[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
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
        className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.paragraphs.map((paragraph, index) => (
          <motion.p key={index} variants={itemVariants}>
            {paragraph}
          </motion.p>
        ))}
      </motion.div>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.qualities.map((quality) => (
          <motion.div
            key={quality.label}
            variants={itemVariants}
            whileHover={{ y: -5, scale: 1.05 }}
            className="p-4 bg-gradient-to-br from-accent/10 to-purple-500/10 border border-accent/20 rounded-lg text-center space-y-2 hover:border-accent/50 transition-colors"
          >
            <motion.div className="text-3xl" whileHover={{ scale: 1.2, rotate: 10 }}>
              {quality.icon}
            </motion.div>
            <p className="font-medium text-sm">{quality.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
