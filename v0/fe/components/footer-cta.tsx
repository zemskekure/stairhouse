"use client"

import { motion } from "framer-motion"

export function FooterCTA() {
  return (
    <section
      id="book"
      className="px-6 md:px-12 py-32 md:py-48 flex flex-col items-center text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <h2 className="font-display text-[clamp(48px,10vw,120px)] leading-[0.85] mb-8 text-foreground">
          VEJDI
          <br />
          DOVNITŘ.
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-[14px] font-light text-foreground/60 leading-relaxed max-w-sm mx-auto mb-10"
        >
          Dům je otevřený. Schody vedou nahoru.
          Objekty čekají na své místo v logu.
        </motion.p>

        <motion.a
          href="mailto:hello@stairhouse.cz"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="inline-block mt-4 px-10 py-5 bg-foreground text-background text-[11px] uppercase tracking-[0.25em] rounded-full hover:scale-105 hover:shadow-lg active:scale-95 transition-all duration-200"
        >
          Napište nám
        </motion.a>
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-6 md:px-12 py-8 border-t border-border">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            Instagram
          </a>
          <a
            href="mailto:hello@stairhouse.cz"
            className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
          >
            Kontakt
          </a>
        </div>

        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          <span>© 2026 Stair House</span>
        </div>
      </div>
    </footer>
  )
}
