"use client"

import { useEffect, useRef, useCallback, useState } from "react"
import { motion } from "framer-motion"

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ""

const PORTAL_IMAGES = [
  `${BASE}/imgs/bialetti.png`,
  `${BASE}/imgs/ilu1.png`,
  `${BASE}/imgs/kaminek.png`,
  `${BASE}/imgs/ilu2.png`,
  `${BASE}/imgs/kamen.png`,
  `${BASE}/imgs/ilu3.png`,
  `${BASE}/imgs/ilu4.png`,
  `${BASE}/imgs/ilu5.png`,
]

// Physics-based: each click adds velocity, friction slows it down
const CLICK_VELOCITY = 14      // images per second added per click
const MAX_VELOCITY = 55        // cap
const FRICTION_FAST = 0.995    // gentle friction at high speed
const FRICTION_SLOW = 0.93     // stronger friction at low speed — snaps to stop
const FRICTION_KNEE = 4        // velocity where friction transitions
const STOP_THRESHOLD = 0.5     // stop when below this speed

function PortalSlot({ imgWidth, imgHeight }: { imgWidth: string; imgHeight: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center" style={{ overflow: "visible" }}>
      {PORTAL_IMAGES.map((src, i) => (
        <div
          key={src}
          data-portal-idx={i}
          className="absolute"
          style={{
            width: imgWidth,
            height: imgHeight,
            opacity: i === 0 ? 1 : 0,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      ))}
    </div>
  )
}

export function HeroLogo() {
  const topLineRef = useRef<HTMLDivElement>(null)
  const bottomLineRef = useRef<HTMLDivElement>(null)
  const [topLineWidth, setTopLineWidth] = useState<number | null>(null)

  // Measure top line width and match HOUSE to it
  useEffect(() => {
    const measure = () => {
      if (topLineRef.current) {
        setTopLineWidth(topLineRef.current.offsetWidth)
      }
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  const velocity = useRef(CLICK_VELOCITY) // start with initial spin
  const accumulator = useRef(0)
  const currentIndex = useRef(0)
  const rafRef = useRef(0)
  const lastTime = useRef(0)

  const showImage = useCallback((index: number) => {
    const els = document.querySelectorAll("[data-portal-idx]")
    els.forEach((el) => {
      const i = parseInt(el.getAttribute("data-portal-idx") || "0", 10)
      ;(el as HTMLElement).style.opacity = i === index ? "1" : "0"
    })
  }, [])

  const loop = useCallback((now: number) => {
    if (lastTime.current === 0) lastTime.current = now
    const dt = (now - lastTime.current) / 1000 // seconds
    lastTime.current = now

    if (velocity.current > STOP_THRESHOLD) {
      // Two-phase friction: coasts long at speed, then snaps to stop
      const f = velocity.current > FRICTION_KNEE ? FRICTION_FAST : FRICTION_SLOW
      velocity.current *= f

      // Accumulate fractional image advances
      accumulator.current += velocity.current * dt

      // Advance images
      while (accumulator.current >= 1) {
        accumulator.current -= 1
        currentIndex.current = (currentIndex.current + 1) % PORTAL_IMAGES.length
        showImage(currentIndex.current)
      }
    }

    rafRef.current = requestAnimationFrame(loop)
  }, [showImage])

  useEffect(() => {
    lastTime.current = 0
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [loop])

  const handleClick = useCallback(() => {
    // Immediately show next image for instant feedback
    currentIndex.current = (currentIndex.current + 1) % PORTAL_IMAGES.length
    showImage(currentIndex.current)
    accumulator.current = 0

    // Add velocity, capped
    velocity.current = Math.min(velocity.current + CLICK_VELOCITY, MAX_VELOCITY)
  }, [showImage])

  useEffect(() => {
    PORTAL_IMAGES.forEach((src) => {
      const img = new window.Image()
      img.src = src
    })
  }, [])

  return (
    <div className="relative w-full">
      {/* Desktop */}
      <div className="hidden md:flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="flex items-center font-display text-[clamp(140px,22vw,380px)] leading-[0.85] tracking-[-0.02em] text-foreground" ref={topLineRef}>
            <span className="select-none">ST</span>

            <div
              onMouseDown={handleClick}
              className="relative flex-shrink-0 cursor-pointer active:scale-95 transition-transform duration-75"
              style={{
                width: "clamp(120px,16vw,280px)",
                height: "clamp(180px,26vw,460px)",
                marginLeft: "-0.3vw",
                marginRight: "-0.3vw",
                overflow: "visible",
              }}
            >
              <PortalSlot imgWidth="clamp(234px,28.6vw,520px)" imgHeight="clamp(312px,41.6vw,728px)" />
            </div>

            <span className="select-none">AIR</span>
          </div>

          <div
            className="font-display text-[clamp(140px,22vw,380px)] leading-[0.85] text-foreground mt-[-0.05em] select-none"
            ref={bottomLineRef}
            style={{ width: topLineWidth || "auto", display: "block" }}
          >
            <span style={{ display: "flex", justifyContent: "space-between" }}>
              {"HOUSE".split("").map((ch, i) => <span key={i}>{ch}</span>)}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Mobile */}
      <div className="md:hidden flex justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="font-display text-[17vw] leading-[0.85] tracking-[-0.02em] text-foreground flex items-center" ref={!topLineWidth ? topLineRef : undefined}>
            <span className="select-none">ST</span>

            <div
              onMouseDown={handleClick}
              onTouchStart={handleClick}
              className="relative cursor-pointer active:scale-95 transition-transform duration-75"
              style={{
                width: "12vw",
                height: "22vw",
                marginLeft: "-0.5vw",
                marginRight: "-0.5vw",
                overflow: "visible",
              }}
            >
              <PortalSlot imgWidth="20vw" imgHeight="28vw" />
            </div>

            <span className="select-none">AIR</span>
          </div>

          <div
            className="font-display text-[17vw] leading-[0.85] text-foreground mt-[-0.05em] select-none"
            style={{ width: topLineWidth || "auto", display: "block" }}
          >
            <span style={{ display: "flex", justifyContent: "space-between" }}>
              {"HOUSE".split("").map((ch, i) => <span key={i}>{ch}</span>)}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
