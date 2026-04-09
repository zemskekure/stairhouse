"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="font-display text-[clamp(36px,5vw,56px)] leading-[0.9] text-foreground">
          KONCEPT
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-6 lg:col-span-5"
        >
          <h2 className="font-display text-[clamp(40px,7vw,72px)] leading-[0.9] mb-8 text-foreground">
            O PROJEKTU
          </h2>
          <div className="space-y-5 text-[15px] leading-relaxed text-foreground/70">
            <p>
              Stair House je projekt malého domu, jehož středem je schodiště.
              Ne jako funkční prvek, ale jako sochařský objekt — páteř,
              kolem které se odehrává vše ostatní.
            </p>
            <p>
              Dům sedí na kamenech. Bílé stěny kontrastují s krajinou,
              červená střecha ho zarámuje. Okno je jedno, ale velké —
              rámuje výhled jako obraz.
            </p>
            <p>
              Kolem domu žijí objekty. Spirály z hlíny, nalezené kameny,
              kresby na papíře. Každý objekt má svůj příběh a místo
              v logu — mezi ST a AIR.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-6 lg:col-span-6 lg:col-start-7"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/stair-detail.jpg"
              alt="Detail schodiště"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Centrální schodiště — dub a ocel
          </p>
        </motion.div>
      </div>
    </section>
  )
}
