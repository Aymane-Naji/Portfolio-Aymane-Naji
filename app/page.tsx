"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Contact from "@/components/contact"

export type Language = "en" | "fr"

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [language, setLanguage] = useState<Language>("en")

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95 text-foreground transition-colors duration-300">
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        language={language}
        setLanguage={setLanguage}
      />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          key={`hero-${language}`}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.5 }}
        >
          <Hero language={language} />
        </motion.div>

        <div className="space-y-20 py-20">
          <motion.section
            id="about"
            className="scroll-mt-20"
            key={`about-${language}`}
            variants={pageVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <About language={language} />
          </motion.section>

          <motion.section
            id="skills"
            className="scroll-mt-20"
            key={`skills-${language}`}
            variants={pageVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Skills language={language} />
          </motion.section>

          <motion.section
            id="experience"
            className="scroll-mt-20"
            key={`experience-${language}`}
            variants={pageVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Experience language={language} />
          </motion.section>

          <motion.section
            id="projects"
            className="scroll-mt-20"
            key={`projects-${language}`}
            variants={pageVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Projects language={language} />
          </motion.section>

          <motion.section
            id="contact"
            className="scroll-mt-20"
            key={`contact-${language}`}
            variants={pageVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <Contact language={language} />
          </motion.section>
        </div>
      </main>
    </div>
  )
}
