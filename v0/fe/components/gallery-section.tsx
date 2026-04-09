"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface GalleryImage {
  src: string
  alt: string
  caption?: string
  span?: "normal" | "wide" | "tall"
}

interface GallerySectionProps {
  images: GalleryImage[]
  onImageClick?: (image: GalleryImage) => void
}

export function GallerySection({ images, onImageClick }: GallerySectionProps) {
  return (
    <section id="gallery" className="px-6 md:px-12 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="font-display text-[clamp(36px,5vw,56px)] leading-[0.9] text-foreground">
          GALERIE
        </h2>
      </motion.div>

      {/* Asymmetrical editorial grid */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {images.map((image, index) => {
          // Create asymmetrical layout patterns
          const patterns = [
            "col-span-12 md:col-span-7 aspect-[4/3]",
            "col-span-12 md:col-span-5 aspect-[3/4]",
            "col-span-6 md:col-span-4 aspect-square",
            "col-span-6 md:col-span-4 aspect-square",
            "col-span-12 md:col-span-4 aspect-[3/4]",
            "col-span-12 md:col-span-6 aspect-[16/10]",
            "col-span-12 md:col-span-6 aspect-[16/10]",
            "col-span-12 md:col-span-5 aspect-[4/3]",
          ]

          const pattern = patterns[index % patterns.length]

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer ${pattern}`}
              onClick={() => onImageClick?.(image)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Hover overlay with caption */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />

              {image.caption && (
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-background">
                    {image.caption}
                  </p>
                </div>
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
