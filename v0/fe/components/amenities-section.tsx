"use client"

import { motion } from "framer-motion"

const features = [
  "Bílé omítané stěny",
  "Červená sedlová střecha",
  "Centrální betonové schodiště",
  "Velké okno do krajiny",
  "Kamenný sokl",
  "Dřevěné detaily",
  "Sochařské objekty v okolí",
  "Ticho",
]

const details = [
  { label: "Typ", value: "Miniaturní dům" },
  { label: "Materiály", value: "Beton, dřevo, kámen" },
  { label: "Dominanta", value: "Schodiště" },
  { label: "Identita", value: "BC Orion, černá, bílá" },
]

export function AmenitiesSection() {
  return (
    <section id="stay" className="px-6 md:px-12 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="font-display text-[clamp(36px,5vw,56px)] leading-[0.9] text-foreground">
          PRVKY
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="font-display text-[clamp(32px,5vw,48px)] leading-[0.9] mb-10 text-foreground">
            VLASTNOSTI
          </h3>
          <ul className="space-y-3">
            {features.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.05 }}
                className="text-[14px] md:text-[15px] font-light text-foreground/80 tracking-wide"
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="font-display text-[clamp(32px,5vw,48px)] leading-[0.9] mb-10 text-foreground">
            DETAILY
          </h3>
          <dl className="space-y-4">
            {details.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="flex justify-between items-baseline border-b border-border pb-3"
              >
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="text-[14px] font-light text-foreground/80">
                  {item.value}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
