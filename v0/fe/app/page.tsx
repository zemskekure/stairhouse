"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { HeroLogo } from "@/components/hero-logo"
import { GallerySection } from "@/components/gallery-section"
import { AmenitiesSection } from "@/components/amenities-section"
import { AboutSection } from "@/components/about-section"
import { FooterCTA, Footer } from "@/components/footer-cta"
import { Lightbox } from "@/components/lightbox"

// Gallery images
const galleryImages = [
  {
    src: "/images/cabin-exterior.jpg",
    alt: "Exteriér chaty",
    caption: "Exteriér",
  },
  {
    src: "/images/stair-detail.jpg",
    alt: "Detail schodiště",
    caption: "Schodiště",
  },
  {
    src: "/images/interior-light.jpg",
    alt: "Světlo v interiéru",
    caption: "Interiér",
  },
  {
    src: "/images/sauna.jpg",
    alt: "Sauna",
    caption: "Sauna",
  },
  {
    src: "/images/forest-view.jpg",
    alt: "Výhled do krajiny",
    caption: "Krajina",
  },
  {
    src: "/images/terrace.jpg",
    alt: "Terasa",
    caption: "Terasa",
  },
  {
    src: "/images/materials.jpg",
    alt: "Materiály a textury",
    caption: "Materiály",
  },
  {
    src: "/images/sculptural-form.jpg",
    alt: "Sochařské objekty",
    caption: "Objekty",
  },
]

export default function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState({
    src: "",
    alt: "",
    caption: "",
  })

  const openLightbox = (src: string, alt: string, caption?: string) => {
    setLightboxImage({ src, alt, caption: caption || "" })
    setLightboxOpen(true)
  }

  return (
    <main className="min-h-screen bg-background grain">
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 pb-16 md:pt-0 md:pb-0">
        <div className="w-full max-w-[95vw]">
          <HeroLogo />

          {/* Auto-peek: nudge the page down slightly after intro to hint there's more */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="hidden md:block mt-24"
            onAnimationComplete={() => {
              // Wait for the logo rotation to finish, then peek-scroll
              setTimeout(() => {
                if (window.scrollY < 10) {
                  window.scrollTo({ top: 120, behavior: "smooth" })
                  // Then scroll back up to let the user take over
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }, 800)
                }
              }, 2000)
            }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-12 bg-foreground/15 mx-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="px-6 md:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="font-display text-[clamp(36px,5vw,56px)] leading-[0.9] text-foreground">
            ÚVOD
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
        >
          <h2 className="font-display text-[clamp(36px,6vw,64px)] leading-[0.95] md:col-span-8 text-foreground">
            DŮM POSTAVENÝ NA KAMENI. SCHODIŠTĚ, KTERÉ VEDE NAHORU I DOVNITŘ.
          </h2>
          <div className="md:col-span-4 md:col-start-9 flex items-end">
            <p className="text-[14px] md:text-[15px] font-light text-foreground/70 leading-relaxed">
              Stair House je miniaturní architektura zasazená do krajiny.
              Bílé stěny, červená střecha, betonové schodiště a kolem
              dokola kameny, objekty a ticho.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Gallery */}
      <GallerySection
        images={galleryImages}
        onImageClick={(img) => openLightbox(img.src, img.alt, img.caption)}
      />

      {/* Amenities */}
      <AmenitiesSection />

      {/* About */}
      <AboutSection />

      {/* Footer CTA */}
      <FooterCTA />

      {/* Footer */}
      <Footer />

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={lightboxImage.src}
        imageAlt={lightboxImage.alt}
        caption={lightboxImage.caption}
      />
    </main>
  )
}
