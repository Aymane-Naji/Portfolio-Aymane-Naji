"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PhotoAlbumProps {
  language: "en" | "fr"
}

export default function PhotoAlbum({ language }: PhotoAlbumProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(0)

  const pages = [
    {
      type: "cover",
      title: "Aymane Naji Moments",
      subtitle: { en: "A Personal Journey", fr: "Un Voyage Personnel" },
    },
    {
      type: "photo",
      src: "/aymane-profile.png",
      alt: "Professional presentation",
      title: { en: "Professional Developer", fr: "Développeur Professionnel" },
    },
    {
      type: "photo",
      src: "/photo-1.png",
      alt: "Working at desk",
      title: { en: "Focused & Dedicated", fr: "Concentré et Déterminé" },
    },
    {
      type: "photo",
      src: "/photo-2.png",
      alt: "Beach celebration",
      title: { en: "Celebrating Success", fr: "Célébrer le Succès" },
    },
    {
      type: "photo",
      src: "/photo-3.png",
      alt: "Evening relaxation",
      title: { en: "Work-Life Balance", fr: "Équilibre Travail-Vie" },
    },
    {
      type: "photo",
      src: "/photo-4.png",
      alt: "Beach sunset",
      title: { en: "Enjoying Moments", fr: "Profiter des Moments" },
    },
  ]

  const nextPage = () => {
    setDirection(1)
    setCurrentPage((prev) => (prev + 1) % pages.length)
  }

  const prevPage = () => {
    setDirection(-1)
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length)
  }

  const pageVariants = {
    enter: (direction: number) => ({
      rotateY: direction > 0 ? 90 : -90,
      opacity: 0,
      x: direction > 0 ? 100 : -100,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      x: 0,
      zIndex: 1,
    },
    exit: (direction: number) => ({
      rotateY: direction < 0 ? 90 : -90,
      opacity: 0,
      x: direction < 0 ? 100 : -100,
      zIndex: 0,
    }),
  }

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-6">
      <div className="relative w-full max-w-xs" style={{ perspective: "1500px" }}>
        {/* Book shadow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-black/25 rounded-full blur-lg" />

        {/* Main book container */}
        <motion.div
          className="relative w-full aspect-[3/4] mx-auto"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-accent via-purple-600 to-pink-500 rounded-l-2xl shadow-2xl z-10 dark:from-accent dark:via-purple-500 dark:to-pink-400" />

          {/* Book edge - right side */}
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-accent/80 dark:bg-accent/60 rounded-r-2xl" />

          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/30 to-accent/10 dark:from-accent/40 dark:to-accent/20 opacity-70" />

          <motion.div
            className="absolute inset-0 left-6 right-0 bg-gradient-to-br from-background via-accent/5 to-purple-100/30 dark:from-slate-900 dark:via-accent/10 dark:to-purple-950/30 rounded-r-2xl shadow-2xl overflow-hidden"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* Paper texture overlay */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage:
                  'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" /></filter><rect width="100" height="100" fill="%23000000" filter="url(%23noise)" opacity="0.05"/></svg>\')',
                backgroundSize: "100px 100px",
              }}
            />

            {/* Page content */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  rotateY: { type: "spring", stiffness: 400, damping: 40, duration: 0.6 },
                  opacity: { duration: 0.4 },
                  x: { type: "spring", stiffness: 400, damping: 40, duration: 0.6 },
                }}
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center p-3 md:p-4"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {pages[currentPage].type === "cover" ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-full space-y-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    <motion.div
                      className="w-10 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent dark:via-accent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                    />

                    {/* Main title */}
                    <div className="text-center space-y-2">
                      <motion.h1
                        className="text-2xl md:text-3xl font-serif font-bold bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent dark:from-accent dark:to-purple-400 tracking-wide"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                      >
                        {pages[currentPage].title}
                      </motion.h1>

                      <motion.p
                        className="text-xs md:text-sm font-serif text-accent/80 dark:text-accent/70 italic tracking-widest"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                      >
                        {pages[currentPage].subtitle[language]}
                      </motion.p>
                    </div>

                    {/* Decorative bottom element */}
                    <motion.div
                      className="w-10 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent dark:via-accent"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    />

                    {/* Author name at bottom */}
                    <motion.p
                      className="absolute bottom-4 text-xs font-serif text-accent/70 dark:text-accent/60 tracking-widest"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.6 }}
                    >
                      {language === "en" ? "By" : "Par"} Aymane Naji
                    </motion.p>
                  </motion.div>
                ) : (
                  <>
                    <Image
                      src={pages[currentPage].src || "/placeholder.svg"}
                      alt={pages[currentPage].alt}
                      fill
                      className="object-cover"
                      priority
                    />

                    <motion.div
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 md:p-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                    >
                      <p className="text-white text-sm md:text-base font-serif italic">
                        {pages[currentPage].title[language]}
                      </p>
                    </motion.div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>

      {/* Navigation controls */}
      <div className="flex items-center justify-center gap-4 md:gap-6">
        <motion.button
          onClick={prevPage}
          whileHover={{ scale: 1.15, rotate: -5 }}
          whileTap={{ scale: 0.85 }}
          className="p-2 rounded-full bg-accent dark:bg-accent text-white hover:bg-accent/90 dark:hover:bg-accent/80 transition-colors shadow-lg"
        >
          <ChevronLeft className="w-4 h-4" />
        </motion.button>

        {/* Page indicators */}
        <div className="flex gap-2">
          {pages.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => {
                setDirection(index > currentPage ? 1 : -1)
                setCurrentPage(index)
              }}
              className={`rounded-full transition-all ${
                index === currentPage
                  ? "bg-accent dark:bg-accent w-6 h-2"
                  : "bg-accent/30 dark:bg-accent/40 w-2 h-2 hover:bg-accent/50 dark:hover:bg-accent/60"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        <motion.button
          onClick={nextPage}
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.85 }}
          className="p-2 rounded-full bg-accent dark:bg-accent text-white hover:bg-accent/90 dark:hover:bg-accent/80 transition-colors shadow-lg"
        >
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Page counter */}
      <motion.div
        className="text-center text-xs md:text-sm font-serif text-accent/70 dark:text-accent/60 tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {language === "en" ? "Page" : "Page"} {currentPage + 1} {language === "en" ? "of" : "sur"} {pages.length}
      </motion.div>
    </div>
  )
}
