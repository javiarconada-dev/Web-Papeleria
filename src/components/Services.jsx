import {
  Printer,
  BookOpen,
  GraduationCap,
  Briefcase,
  Gift,
  Palette,
} from 'lucide-react'

const services = [
  {
    icon: Printer,
    title: 'Copistería e imprenta',
    description:
      'Impresión en blanco y negro y color, fotocopias, escaneado, plotter y gran formato. Calidad profesional para todos tus proyectos.',
    color: 'coral',
  },
  {
    icon: BookOpen,
    title: 'Encuadernación',
    description:
      'Encuadernación en espiral, térmica, grapada y encolada. Plastificados, laminados y acabados profesionales.',
    color: 'navy',
  },
  {
    icon: GraduationCap,
    title: 'Material escolar',
    description:
      'Mochilas, cuadernos, bolígrafos, lápices de colores y todo lo necesario para empezar el curso con buen pie.',
    color: 'sage',
  },
  {
    icon: Briefcase,
    title: 'Material de oficina',
    description:
      'Carpetas, archivadores, papel, sobres, calculadoras y consumibles de impresora. Abastecemos tu empresa.',
    color: 'sand',
  },
  {
    icon: Gift,
    title: 'Regalos y detalles',
    description:
      'Tarjetas, bolsas de regalo, envoltorios, papelería bonita y detalles únicos para cada ocasión especial.',
    color: 'coral',
  },
  {
    icon: Palette,
    title: 'Papelería creativa',
    description:
      'Washi tapes, sellos, tintas, papeles especiales, scrapbooking y lettering. Da rienda suelta a tu creatividad.',
    color: 'sage',
  },
]

const colorMap = {
  coral: {
    bg: 'bg-coral/10',
    icon: 'text-coral',
    accent: 'bg-coral',
  },
  navy: {
    bg: 'bg-navy/5',
    icon: 'text-navy',
    accent: 'bg-navy',
  },
  sage: {
    bg: 'bg-sage/10',
    icon: 'text-sage-dark',
    accent: 'bg-sage',
  },
  sand: {
    bg: 'bg-sand/30',
    icon: 'text-sand-dark',
    accent: 'bg-sand-dark',
  },
}

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-coral font-semibold text-sm uppercase tracking-widest">
            Nuestros servicios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mt-3 mb-4">
            Todo lo que necesitas, en un solo lugar
          </h2>
          <p className="text-navy-light text-lg">
            Desde una simple fotocopia hasta un proyecto de encuadernación
            completo. Estamos aquí para ayudarte.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const colors = colorMap[service.color]
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative bg-cream rounded-2xl p-6 lg:p-8 border border-cream-dark/50 hover:border-transparent hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-navy mb-3">
                  {service.title}
                </h3>
                <p className="text-navy-light leading-relaxed text-[15px]">
                  {service.description}
                </p>
                <div className={`absolute bottom-0 left-6 right-6 h-0.5 ${colors.accent} rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left`} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
