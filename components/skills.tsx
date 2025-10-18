"use client"

import { motion } from "framer-motion"
import type { Language } from "@/app/page"

interface SkillsProps {
  language: Language
}

export default function Skills({ language }: SkillsProps) {
  const content = {
    en: {
      title: "Technical Skills",
      categories: [
        {
          title: "Frontend",
          skills: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "React.js"],
        },
        {
          title: "Backend",
          skills: ["Node.js", "Express.js", "PHP", "Laravel", "Python", "MongoDB", "SQL","Java"],
        },
        {
          title: "Tools & Collaboration",
          skills: ["Git", "GitHub", "GitLab", "Jira", "Docker", "Figma"],
        },
        {
          title: "AI & Emerging Tech",
          skills: ["LLMs Integration", "Ollama", "Python", "AI-Powered Applications"],
        },
      ],
    },
    fr: {
      title: "Compétences Techniques",
      categories: [
        {
          title: "Frontend",
          skills: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "React.js"],
        },
        {
          title: "Backend",
          skills: ["Node.js", "Express.js", "PHP", "Laravel", "Python", "MongoDB", "SQL"],
        },
        {
          title: "Outils & Collaboration",
          skills: ["Git", "GitHub", "GitLab", "Jira", "Docker", "Figma"],
        },
        {
          title: "IA & Technologies Émergentes",
          skills: ["Intégration LLMs", "Ollama", "Python", "Applications Alimentées par l'IA"],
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

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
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
        className="grid md:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.categories.map((category) => (
          <motion.div
            key={category.title}
            variants={categoryVariants}
            className="space-y-4 p-6 rounded-lg bg-gradient-to-br from-muted/50 to-muted/20 border border-border/50 hover:border-accent/50 transition-colors"
          >
            <h3 className="text-xl font-semibold bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gradient-to-r from-accent/20 to-purple-500/20 text-foreground rounded-full text-sm font-medium hover:from-accent/40 hover:to-purple-500/40 border border-accent/30 hover:border-accent/60 transition-all cursor-pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
