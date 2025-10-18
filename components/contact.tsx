"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"

interface ContactProps {
  language: Language
}

export default function Contact({ language }: ContactProps) {
  const content = {
    en: {
      title: "Get In Touch",
      description:
        "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hello, feel free to reach out!",
      email: "Email",
      phone: "Phone",
      location: "Location",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyright: "© 2025 Aymane Naji. All rights reserved.",
    },
    fr: {
      title: "Me Contacter",
      description:
        "Je suis toujours intéressé par les nouveaux projets et opportunités. Que vous ayez une question ou que vous vouliez simplement dire bonjour, n'hésitez pas à me contacter!",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      github: "GitHub",
      linkedin: "LinkedIn",
      copyright: "© 2025 Aymane Naji. Tous droits réservés.",
    },
  }

  const text = content[language]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="space-y-8 pb-20">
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
        className="max-w-2xl space-y-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-lg text-muted-foreground leading-relaxed">{text.description}</p>

        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Email */}
          <motion.div
            variants={itemVariants}
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-accent/10 to-purple-500/10 border border-accent/20 hover:border-accent/50 transition-colors"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 bg-gradient-to-br from-accent to-purple-500 rounded-lg flex items-center justify-center text-white flex-shrink-0"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </motion.div>
            <div>
              <p className="text-sm text-muted-foreground">{text.email}</p>
              <a
                href="mailto:najiaymane4@gmail.com"
                className="text-lg font-semibold hover:text-accent transition-colors"
              >
                najiaymane4@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            variants={itemVariants}
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-purple-500/10 to-accent/10 border border-purple-500/20 hover:border-purple-500/50 transition-colors"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 bg-gradient-to-br from-purple-500 to-accent rounded-lg flex items-center justify-center text-white flex-shrink-0"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.95 21c-1.05 0-2.08-.475-3.1-1.425-1.025-.95-2.02-2.225-2.99-3.725-.97-1.5-1.865-3.125-2.685-4.875-.82-1.75-1.565-3.575-2.235-5.475-.67-1.9-1.165-3.85-1.485-5.85C7.26 1.575 8.295.5 9.57.5c.405 0 .81.09 1.215.27.405.18.765.495 1.08.945l2.52 3.78c.315.45.54.945.675 1.485.135.54.135 1.08 0 1.62l-1.26 2.52c-.09.18-.135.405-.135.675 0 .27.045.495.135.675.315.63.765 1.305 1.35 2.025.585.72 1.215 1.395 1.89 2.025.675.63 1.35 1.26 2.025 1.89.72.585 1.395 1.035 2.025 1.35.18.09.405.135.675.135.27 0 .495-.045.675-.135l2.52-1.26c.54-.135 1.08-.135 1.62 0 .54.135 1.035.36 1.485.675l3.78 2.52c.45.315.765.675.945 1.08.18.405.27.81.27 1.215 0 1.275-1.075 2.31-3.225 3.105-1.9.67-3.85 1.165-5.85 1.485z" />
              </svg>
            </motion.div>
            <div>
              <p className="text-sm text-muted-foreground">{text.phone}</p>
              <a href="tel:+212651151517" className="text-lg font-semibold hover:text-accent transition-colors">
                +212 6 51 15 15 17
              </a>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-accent/10 to-purple-500/10 border border-accent/20 hover:border-accent/50 transition-colors"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 bg-gradient-to-br from-accent to-purple-500 rounded-lg flex items-center justify-center text-white flex-shrink-0"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 7 10 13 10 13s10-6 10-13c0-5.52-4.48-10-10-10zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
              </svg>
            </motion.div>
            <div>
              <p className="text-sm text-muted-foreground">{text.location}</p>
              <p className="text-lg font-semibold">Safi, Morocco</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="pt-8 flex gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.a
            href="https://github.com/Aymane-Naji"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-accent to-purple-500 text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {text.github}
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/aymane-naji"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 border border-accent rounded-lg font-medium hover:bg-accent/10 transition-colors"
          >
            {text.linkedin}
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="pt-12 mt-12 border-t border-border"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm text-muted-foreground">{text.copyright}</p>
      </motion.div>
    </section>
  )
}
