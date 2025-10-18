"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"

interface ExperienceProps {
  language: Language
}

export default function Experience({ language }: ExperienceProps) {
  const content = {
    en: {
      title: "Experience & Education",
      experience: "Professional Experience",
      education: "Education",
      experiences: [
        {
          title: "Full Stack Developer",
          company: "OCP - Centre R&D - UM6P",
          period: "01/03/2025 - 01/04/2025",
          description: "Developing a comprehensive stock and employee management system with full-stack technologies.",
          technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
        },
      ],
      educationList: [
        {
          degree: "Licence d'État en Génie Informatique",
          school: "High Tech",
          period: "10/2025 - Present",
        },
        {
          degree: "Diplôme de Technicien Spécialisé in Digital Development (Web Full Stack)",
          school: "ISTA NTIC SAFI",
          period: "2023 - 2025",
        },
        {
          degree: "Bachelor in Computer Science",
          school: "Nanjing University of Posts and Telecommunications",
          period: "2021 - 2023",
        },
        {
          degree: "Chinese Language Year (HSK2)",
          school: "Nanchang University",
          period: "2021",
        },
        {
          degree: "Baccalauréat in SVT",
          school: "Lycée Ibn Moulay Elhaj",
          period: "2020",
        },
      ],
    },
    fr: {
      title: "Expérience & Éducation",
      experience: "Expérience Professionnelle",
      education: "Éducation",
      experiences: [
        {
          title: "Développeur Full Stack",
          company: "OCP - Centre R&D - UM6P",
          period: "01/03/2025 - 01/04/2025",
          description:
            "Développement d'un système complet de gestion des stocks et des employés avec des technologies full-stack.",
          technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
        },
      ],
      educationList: [
        {
          degree: "Licence d'État en Génie Informatique",
          school: "High Tech",
          period: "10/2025 - Présent",
        },
        {
          degree: "Diplôme de Technicien Spécialisé en Développement Digital (Web Full Stack)",
          school: "ISTA NTIC SAFI",
          period: "2023 - 2025",
        },
        {
          degree: "Licence en Informatique",
          school: "Université Nanjing des Postes et Télécommunications",
          period: "2021 - 2023",
        },
        {
          degree: "Année du langue Chinois (HSK2)",
          school: "Université Nanchang",
          period: "2021",
        },
        {
          degree: "Baccalauréat en SVT",
          school: "Lycée Ibn Moulay Elhaj",
          period: "2020",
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
    <section className="space-y-12">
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

      <div className="space-y-8">
        {/* Professional Experience */}
        <div>
          <motion.h3
            className="text-2xl font-semibold mb-6 bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {text.experience}
          </motion.h3>
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {text.experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="group relative border-l-2 border-accent pl-6 pb-6 hover:border-purple-500 transition-colors"
              >
                <motion.div
                  className="absolute -left-3 top-0 w-4 h-4 bg-gradient-to-r from-accent to-purple-500 rounded-full"
                  whileHover={{ scale: 1.3 }}
                />

                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                  <div>
                    <h4 className="text-lg font-semibold group-hover:text-accent transition-colors">{exp.title}</h4>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <motion.span
                    className="text-sm text-muted-foreground whitespace-nowrap px-3 py-1 bg-accent/10 rounded-full"
                    whileHover={{ scale: 1.05 }}
                  >
                    {exp.period}
                  </motion.span>
                </div>
                <p className="text-muted-foreground mb-3 leading-relaxed">{exp.description}</p>
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {exp.technologies.map((tech) => (
                    <motion.span
                      key={tech}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="text-xs px-3 py-1 bg-gradient-to-r from-accent/20 to-purple-500/20 text-accent rounded-full border border-accent/30 hover:border-accent/60 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education */}
        <div>
          <motion.h3
            className="text-2xl font-semibold mb-6 bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {text.education}
          </motion.h3>
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {text.educationList.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 10 }}
                className="group relative border-l-2 border-purple-500 pl-6 pb-4 hover:border-accent transition-colors"
              >
                <motion.div
                  className="absolute -left-3 top-0 w-4 h-4 bg-gradient-to-r from-purple-500 to-accent rounded-full"
                  whileHover={{ scale: 1.3 }}
                />
                <h4 className="text-lg font-semibold group-hover:text-accent transition-colors">{edu.degree}</h4>
                <p className="text-muted-foreground">{edu.school}</p>
                <motion.p className="text-sm text-muted-foreground" whileHover={{ x: 5 }}>
                  {edu.period}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
