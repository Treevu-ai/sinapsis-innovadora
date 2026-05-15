"use client"

import { useEffect, useRef } from "react"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { SplitFlapText, SplitFlapMuteToggle, SplitFlapAudioProvider } from "@/components/split-flap-text"
import { AnimatedNoise } from "@/components/animated-noise"
import { BitmapChevron } from "@/components/bitmap-chevron"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        y: -100,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center pl-6 md:pl-28 pr-6 md:pr-12 pt-20 pb-24 md:pt-0 md:pb-0">
      <AnimatedNoise opacity={0.03} />

      {/* Left vertical label — hidden on mobile to avoid overlap */}
      <div className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground -rotate-90 origin-left block whitespace-nowrap">
          SINAPSIS
        </span>
      </div>

      {/* Main content */}
      <div ref={contentRef} className="flex-1 w-full min-w-0">
        <SplitFlapAudioProvider>
          <div className="relative">
            <SplitFlapText text="SINAPSIS" speed={80} />
            <div className="mt-4">
              <SplitFlapMuteToggle />
            </div>
          </div>
        </SplitFlapAudioProvider>

        <h2 className="font-[var(--font-bebas)] text-muted-foreground/60 text-[clamp(0.85rem,2.5vw,2rem)] mt-4 tracking-wide">
          Diseño · Creatividad · Transformación
        </h2>

        <p className="mt-8 md:mt-12 max-w-md font-mono text-sm text-muted-foreground leading-relaxed">
          Somos el puente entre la visión estratégica y la ejecución digital. Diseñamos experiencias, construimos sistemas e impulsamos la transformación con inteligencia agéntica.
        </p>

        <div className="mt-10 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
          <a
            href="#work"
            className="group inline-flex items-center gap-3 border border-foreground/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground hover:border-accent hover:text-accent transition-all duration-200"
          >
            <ScrambleTextOnHover text="Ver Servicios" as="span" duration={0.6} />
            <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
          </a>
          <a
            href="#signals"
            className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            Perspectivas
          </a>
        </div>
      </div>

      {/* Floating info tag — only on md+, contact widget occupies bottom-right on mobile */}
      <div className="hidden md:block absolute bottom-12 left-28">
        <div className="border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          v.01 / Build Experimental
        </div>
      </div>
    </section>
  )
}
