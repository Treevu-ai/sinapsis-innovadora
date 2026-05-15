"use client"

import { useRef, useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const signals = [
  {
    date: "2025.06.10",
    title: "Identidad Convergente",
    note: "Cuando el branding evoluciona junto con la inteligencia de la marca.",
    detail: {
      body: "La identidad de marca ya no es un manual estático. En Sinapsis exploramos cómo los sistemas de identidad pueden ser vivos: adaptativos, coherentes y capaces de expresarse en cualquier contexto digital o físico sin perder su esencia. El diseño de marca hoy es diseño de sistemas.",
      highlights: [
        "El logo es solo el 5% de una identidad real",
        "Los sistemas de diseño vivos se actualizan con la organización",
        "La coherencia visual genera confianza medible en el usuario",
      ],
      status: "Publicado",
    },
  },
  {
    date: "2025.05.28",
    title: "Estrategia Agéntica",
    note: "Cómo los agentes de IA redefinen la toma de decisiones empresariales.",
    detail: {
      body: "La transformación digital agéntica no es automatizar lo que ya existe, es reimaginar cómo opera una organización cuando los agentes inteligentes pueden ejecutar estrategias de forma autónoma. El rol del estratega humano se eleva: de ejecutor a arquitecto de sistemas.",
      highlights: [
        "Los agentes reducen latencia decisional de días a segundos",
        "La estrategia se convierte en arquitectura de comportamiento",
        "Las organizaciones agénticas aprenden y se adaptan continuamente",
      ],
      status: "Publicado",
    },
  },
  {
    date: "2025.05.15",
    title: "Diseño Sistémico",
    note: "De la pantalla al ecosistema: pensar en sistemas cambia todo.",
    detail: {
      body: "Diseñar una pantalla es resolver un problema puntual. Diseñar un sistema es resolver una categoría de problemas. En Sinapsis creemos que la creatividad más poderosa no inventa soluciones individuales sino que construye estructuras que generan soluciones de forma sostenida.",
      highlights: [
        "Un buen sistema diseña por ti el 80% de los casos",
        "La consistencia no es restricción, es libertad operativa",
        "Los design systems reducen tiempo de producción hasta un 60%",
      ],
      status: "Publicado",
    },
  },
  {
    date: "2025.04.30",
    title: "Creatividad Aumentada",
    note: "El nuevo rol del creativo en la era de la inteligencia generativa.",
    detail: {
      body: "La IA generativa no reemplaza al creativo, redefine su rol. El diseñador, el estratega y el comunicador del futuro son curadores de intención: saben exactamente qué quieren lograr y usan sistemas inteligentes para ejecutarlo con precisión y velocidad sin precedentes.",
      highlights: [
        "La velocidad creativa se multiplica por 10 con las herramientas correctas",
        "El criterio humano es más valioso que nunca en la selección y dirección",
        "La IA amplifica la voz creativa, no la silencia",
      ],
      status: "Publicado",
    },
  },
  {
    date: "2025.04.12",
    title: "Transformación Real",
    note: "Casos donde la transformación digital va más allá de la tecnología.",
    detail: {
      body: "La transformación digital fracasa cuando se trata como un proyecto de IT. Triunfa cuando se trata como un cambio cultural y estratégico liderado desde el diseño y la creatividad. En Sinapsis acompañamos ese proceso completo: desde la visión hasta la adopción real.",
      highlights: [
        "El 70% de las transformaciones digitales no logran sus objetivos por falta de adopción",
        "El diseño centrado en personas aumenta la tasa de adopción en 3x",
        "La transformación real requiere cambiar comportamientos, no solo herramientas",
      ],
      status: "Publicado",
    },
  },
]

export function SignalsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !cursorRef.current) return

    const section = sectionRef.current
    const cursor = cursorRef.current

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      gsap.to(cursor, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        duration: 0.5,
        ease: "power3.out",
      })
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    section.addEventListener("mousemove", handleMouseMove)
    section.addEventListener("mouseenter", handleMouseEnter)
    section.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      section.removeEventListener("mousemove", handleMouseMove)
      section.removeEventListener("mouseenter", handleMouseEnter)
      section.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !cardsRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const cards = cardsRef.current?.querySelectorAll("article")
      if (cards) {
        gsap.fromTo(
          cards,
          { x: -100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="signals" ref={sectionRef} className="relative py-16 md:py-32 pl-6 md:pl-28">
      <div
        ref={cursorRef}
        className={cn(
          "pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-50",
          "w-12 h-12 rounded-full border-2 border-accent bg-accent",
          "transition-opacity duration-300",
          isHovering ? "opacity-100" : "opacity-0",
        )}
      />

      <div ref={headerRef} className="mb-16 pr-6 md:pr-12">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">01 / Perspectivas</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-4xl md:text-7xl tracking-tight">IDEAS Y SEÑALES</h2>
      </div>

      <div
        ref={(el) => {
          scrollRef.current = el
          cardsRef.current = el
        }}
        className="flex gap-8 overflow-x-auto pb-8 pr-12 scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {signals.map((signal, index) => (
          <SignalCard key={index} signal={signal} index={index} />
        ))}
      </div>
    </section>
  )
}

function SignalCard({
  signal,
  index,
}: {
  signal: (typeof signals)[number]
  index: number
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <article
        className={cn(
          "group relative flex-shrink-0 w-[min(20rem,80vw)] cursor-pointer",
          "transition-transform duration-500 ease-out",
          "hover:-translate-y-2",
        )}
        onClick={() => setIsOpen(true)}
      >
        <div className="relative bg-card border border-border/50 md:border-t md:border-l md:border-r-0 md:border-b-0 p-8">
          <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-border/40 to-transparent" />

          <div className="flex items-baseline justify-between mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              No. {String(index + 1).padStart(2, "0")}
            </span>
            <time className="font-mono text-[10px] text-muted-foreground/60">{signal.date}</time>
          </div>

          <h3 className="font-[var(--font-bebas)] text-4xl tracking-tight mb-4 group-hover:text-accent transition-colors duration-300">
            {signal.title}
          </h3>

          <div className="w-12 h-px bg-accent/60 mb-6 group-hover:w-full transition-all duration-500" />

          <p className="font-mono text-xs text-muted-foreground leading-relaxed">{signal.note}</p>

          <span className="mt-4 block font-mono text-[9px] uppercase tracking-widest text-muted-foreground/40 group-hover:text-accent/60 transition-colors duration-300">
            Leer más →
          </span>

          <div className="absolute bottom-0 right-0 w-6 h-6 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-background rotate-45 translate-x-4 translate-y-4 border-t border-l border-border/30" />
          </div>
        </div>

        <div className="absolute inset-0 -z-10 translate-x-1 translate-y-1 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </article>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg border-border/60 bg-card p-0 overflow-hidden">
          <div className="border-b border-border/30 px-8 py-6">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                No. {String(index + 1).padStart(2, "0")}
              </span>
              <time className="font-mono text-[10px] text-muted-foreground/50">{signal.date}</time>
            </div>
            <DialogHeader>
              <DialogTitle className="font-[var(--font-bebas)] text-4xl tracking-tight text-foreground mt-2">
                {signal.title}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="px-8 py-6 space-y-6">
            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              {signal.detail.body}
            </p>

            <div>
              <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent mb-3">
                Claves
              </h4>
              <ul className="space-y-2">
                {signal.detail.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-accent mt-0.5">—</span>
                    <span className="font-mono text-xs text-muted-foreground leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-border/20 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Estado</span>
              <span className="font-mono text-[10px] text-accent">{signal.detail.status}</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
