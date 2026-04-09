"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export interface PortalAsset {
  src: string
  alt: string
  type: "cutout" | "photo"
  caption?: string
}

interface LogoPortalProps {
  assets: PortalAsset[]
  autoplayInterval?: number
  onImageClick?: (asset: PortalAsset, index: number) => void
}

export function LogoPortal({
  assets,
  autoplayInterval = 3000,
  onImageClick,
}: LogoPortalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goToNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % assets.length)
  }, [assets.length])

  useEffect(() => {
    if (assets.length <= 1) return
    const interval = setInterval(goToNext, autoplayInterval)
    return () => clearInterval(interval)
  }, [autoplayInterval, goToNext, assets.length])

  const currentAsset = assets[currentIndex]

  return (
    <div className="relative w-full h-full">
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentIndex}
            initial={{
              opacity: 0,
              scale: 1.02,
              x: direction * 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
              x: direction * -10,
            }}
            transition={{
              duration: 0.4,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentAsset.src}
              alt={currentAsset.alt}
              fill
              className={`${
                currentAsset.type === "cutout"
                  ? "object-contain"
                  : "object-cover"
              }`}
              sizes="(max-width: 768px) 25vw, 15vw"
              priority={currentIndex === 0}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
