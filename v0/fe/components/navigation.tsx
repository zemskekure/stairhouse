"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
  { label: "Projekt", href: "#stay" },
  { label: "Galerie", href: "#gallery" },
  { label: "Koncept", href: "#about" },
  { label: "Kontakt", href: "#book" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      // Show mini logo once user scrolls past ~70% of viewport
      setPastHero(window.scrollY > window.innerHeight * 0.7)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-sm" : ""
      }`}
    >
      <nav className="flex items-center justify-between px-6 md:px-12 py-5">
        {/* Mini logo — appears on scroll */}
        <div className="relative h-6 flex items-center">
          <AnimatePresence>
            {pastHero && (
              <motion.a
                href="#"
                initial={{ x: -80 }}
                animate={{ x: 0 }}
                exit={{ x: -80 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="font-display text-[22px] leading-none tracking-[-0.02em] text-foreground hover:text-foreground/70 transition-colors select-none whitespace-nowrap"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: "smooth" })
                }}
              >
                ST<span className="inline-block" style={{ width: "0.25em" }} />AIR HOUSE
              </motion.a>
            )}
          </AnimatePresence>
        </div>

        <div className="relative h-6 flex items-center">
          <AnimatePresence>
            {pastHero && (
              <motion.ul
                initial={{ x: 80 }}
                animate={{ x: 0 }}
                exit={{ x: 80 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="flex items-center gap-6 md:gap-8"
              >
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-[11px] font-medium uppercase tracking-[0.15em] text-foreground/70 hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </motion.header>
  )
}
