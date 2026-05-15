"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: "Identidad de Marca",
    medium: "Diseño",
    description: "Sistemas de identidad visual que comunican visión y generan conexión emocional duradera.",
    span: "col-span-2 row-span-1 md:col-span-2 md:row-span-2",
    detail: {
      overview:
        "Construimos identidades de marca completas: desde el concepto estratégico hasta el sistema visual aplicado. No solo diseñamos logos, diseñamos lenguajes visuales coherentes que funcionan en cada punto de contacto con el cliente y que escalan con el crecimiento de la organización.",
      aspects: [
        "Investigación de marca y posicionamiento competitivo",
        "Diseño de logo, paleta, tipografía y sistema visual",
        "Manual de identidad y guías de aplicación",
        "Adaptación para entornos digitales, impresos y motion",
      ],
      entregables: ["Logo y variantes", "Manual de marca", "Kit de activos digitales", "Plantillas aplicadas"],
      status: "Servicio activo",
    },
  },
  {
    title: "Estrategia Digital",
    medium: "Estrategia",
    description: "Roadmaps de transformación centrados en las personas y ejecutados con precisión agéntica.",
    span: "col-span-1 row-span-1",
    detail: {
      overview:
        "Desarrollamos estrategias digitales que conectan los objetivos del negocio con la realidad del usuario. Definimos rutas claras de transformación que integran tecnología, procesos y personas para generar resultados sostenibles y medibles.",
      aspects: [
        "Diagnóstico digital y análisis de madurez organizacional",
        "Definición de objetivos estratégicos y KPIs",
        "Diseño del roadmap de transformación por fases",
        "Integración de herramientas y plataformas digitales",
      ],
      entregables: ["Plan estratégico", "Roadmap de transformación", "Marco de métricas", "Talleres de alineación"],
      status: "Servicio activo",
    },
  },
  {
    title: "Experiencia de Usuario",
    medium: "UX / UI",
    description: "Interfaces y flujos de experiencia que reducen fricción y amplifican el impacto.",
    span: "col-span-1 row-span-1 md:col-span-1 md:row-span-2",
    detail: {
      overview:
        "Diseñamos productos digitales centrados en las personas. Desde la investigación con usuarios hasta el prototipado y entrega de especificaciones de desarrollo, creamos experiencias que son intuitivas, accesibles y memorables.",
      aspects: [
        "Investigación cualitativa y cuantitativa con usuarios reales",
        "Arquitectura de información y diseño de flujos",
        "Prototipado interactivo y pruebas de usabilidad",
        "Diseño visual de interfaz y sistema de componentes",
      ],
      entregables: ["Research report", "Wireframes y prototipos", "UI Kit", "Especificaciones de desarrollo"],
      status: "Servicio activo",
    },
  },
  {
    title: "Innovación Aplicada",
    medium: "Innovación",
    description: "Metodologías que conectan el insight humano con soluciones tecnológicas accionables.",
    span: "col-span-1 row-span-1",
    detail: {
      overview:
        "Facilitamos procesos de innovación que van de la ideación a la validación. Usamos metodologías ágiles y centradas en el usuario para descubrir oportunidades reales y convertirlas en soluciones concretas que el mercado adopta.",
      aspects: [
        "Design Thinking y facilitación de talleres de innovación",
        "Identificación de oportunidades y espacios de diseño",
        "Prototipado rápido y validación con usuarios",
        "Escalamiento de soluciones validadas al negocio",
      ],
      entregables: ["Mapa de oportunidades", "Prototipos validados", "Plan de escalamiento", "Reporte de hallazgos"],
      status: "Servicio activo",
    },
  },
  {
    title: "Transformación Agéntica",
    medium: "IA Agéntica",
    description: "Implementación de agentes autónomos que automatizan procesos y generan valor continuo.",
    span: "col-span-2 row-span-1",
    detail: {
      overview:
        "Diseñamos e implementamos sistemas de agentes de IA que transforman cómo opera una organización. Los agentes autónomos ejecutan tareas complejas, aprenden del contexto y colaboran con los equipos humanos para generar valor de forma continua y escalable.",
      aspects: [
        "Diagnóstico de procesos automatizables con IA agéntica",
        "Diseño de arquitecturas multi-agente para el negocio",
        "Implementación y entrenamiento de agentes especializados",
        "Monitoreo, ajuste y evolución continua del sistema",
      ],
      entregables: ["Mapa de automatización", "Agentes implementados", "Panel de control", "Protocolo de evolución"],
      status: "Servicio activo",
    },
  },
  {
    title: "Contenido Creativo",
    medium: "Creatividad",
    description: "Narrativas y piezas creativas que posicionan, diferencian y generan conexión real.",
    span: "col-span-1 row-span-1",
    detail: {
      overview:
        "Creamos contenido que cuenta historias verdaderas con fuerza creativa. Desde la estrategia de contenidos hasta la producción de piezas visuales, copy y campañas, ayudamos a las marcas a comunicar con claridad, originalidad y propósito.",
      aspects: [
        "Estrategia de contenidos y calendario editorial",
        "Dirección creativa y producción de piezas visuales",
        "Copywriting estratégico y narrativa de marca",
        "Contenido para redes sociales, web y campañas",
      ],
      entregables: ["Estrategia de contenidos", "Banco de piezas", "Guía de tono y voz", "Calendario editorial"],
      status: "Servicio activo",
    },
  },
]

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return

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
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const cards = gridRef.current?.querySelectorAll("article")
      if (cards && cards.length > 0) {
        gsap.set(cards, { y: 60, opacity: 0 })
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative py-16 md:py-32 pl-6 md:pl-28 pr-6 md:pr-12">
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">02 / Servicios</span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-4xl md:text-7xl tracking-tight">LO QUE HACEMOS</h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          Diseño, creatividad, innovación, estrategia y transformación digital agéntica.
        </p>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 auto-rows-[160px] md:auto-rows-[200px]"
      >
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} persistHover={index === 0} />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
  persistHover = false,
}: {
  service: (typeof services)[number]
  index: number
  persistHover?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const [isScrollActive, setIsScrollActive] = useState(false)

  useEffect(() => {
    if (!persistHover || !cardRef.current) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 80%",
        onEnter: () => setIsScrollActive(true),
      })
    }, cardRef)

    return () => ctx.revert()
  }, [persistHover])

  const isActive = isHovered || isScrollActive

  return (
    <>
      <article
        ref={cardRef}
        className={cn(
          "group relative border border-border/40 p-5 flex flex-col justify-between transition-all duration-500 cursor-pointer overflow-hidden",
          service.span,
          isActive && "border-accent/60",
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsOpen(true)}
      >
        <div
          className={cn(
            "absolute inset-0 bg-accent/5 transition-opacity duration-500",
            isActive ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="relative z-10">
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {service.medium}
          </span>
          <h3
            className={cn(
              "mt-3 font-[var(--font-bebas)] text-2xl md:text-4xl tracking-tight transition-colors duration-300",
              isActive ? "text-accent" : "text-foreground",
            )}
          >
            {service.title}
          </h3>
        </div>

        <div className="relative z-10">
          <p
            className={cn(
              "font-mono text-xs text-muted-foreground leading-relaxed transition-all duration-500 max-w-[280px]",
              isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
            )}
          >
            {service.description}
          </p>
          <span
            className={cn(
              "mt-3 font-mono text-[9px] uppercase tracking-widest transition-all duration-500",
              isActive ? "opacity-60 translate-y-0 text-accent" : "opacity-0 translate-y-2",
            )}
          >
            Ver detalle →
          </span>
        </div>

        <span
          className={cn(
            "absolute bottom-4 right-4 font-mono text-[10px] transition-colors duration-300",
            isActive ? "text-accent" : "text-muted-foreground/40",
          )}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div
          className={cn(
            "absolute top-0 right-0 w-12 h-12 transition-all duration-500",
            isActive ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
          <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
        </div>
      </article>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg border-border/60 bg-card p-0 overflow-hidden">
          <div className="border-b border-border/30 px-8 py-6">
            <div className="flex items-center justify-between mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                {String(index + 1).padStart(2, "0")} / {service.medium}
              </span>
              <span className="font-mono text-[10px] text-accent/60">{service.detail.status}</span>
            </div>
            <DialogHeader>
              <DialogTitle className="font-[var(--font-bebas)] text-4xl tracking-tight text-foreground mt-2">
                {service.title}
              </DialogTitle>
            </DialogHeader>
          </div>

          <div className="px-8 py-6 space-y-6">
            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              {service.detail.overview}
            </p>

            <div>
              <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent mb-3">
                Cómo trabajamos
              </h4>
              <ul className="space-y-2">
                {service.detail.aspects.map((aspect, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-accent mt-0.5">—</span>
                    <span className="font-mono text-xs text-muted-foreground leading-relaxed">{aspect}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent mb-3">
                Entregables
              </h4>
              <div className="flex flex-wrap gap-2">
                {service.detail.entregables.map((e, i) => (
                  <span
                    key={i}
                    className="font-mono text-[10px] px-2 py-1 border border-border/50 text-muted-foreground"
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
