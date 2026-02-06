import { ArrowDown, Printer, BookOpen, Palette } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sand/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 bg-sage/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-coral/10 rounded-full blur-3xl" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(#3D405B 1px, transparent 1px), linear-gradient(90deg, #3D405B 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-cream-dark/50">
              <span className="w-2 h-2 bg-sage rounded-full animate-pulse" />
              <span className="text-sm text-navy-light font-medium">
                Más de 25 años en tu barrio
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-navy leading-[1.1] mb-6">
              Donde tus ideas{' '}
              <span className="text-coral italic">toman forma</span>
            </h1>

            <p className="text-lg text-navy-light leading-relaxed mb-8 max-w-md">
              Papelería, copistería e imprenta de barrio. Todo lo que necesitas
              para estudiar, trabajar y crear, con la atención de siempre.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center bg-coral text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-coral-dark transition-all hover:shadow-lg hover:shadow-coral/25"
              >
                Contacta con nosotros
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center justify-center bg-white text-navy px-8 py-4 rounded-full text-base font-semibold border border-cream-dark hover:border-navy/20 transition-all"
              >
                Ver servicios
              </a>
            </div>
          </div>

          {/* Hero visual - stylized cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark/50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-coral/10 rounded-xl flex items-center justify-center mb-4">
                  <Printer className="w-6 h-6 text-coral" />
                </div>
                <h3 className="font-semibold text-navy mb-1">Copistería</h3>
                <p className="text-sm text-navy-light">
                  Impresión, encuadernación y plastificado
                </p>
              </div>
              <div className="bg-sand/30 rounded-2xl p-6 border border-sand/50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-sand/50 rounded-xl flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-sand-dark" />
                </div>
                <h3 className="font-semibold text-navy mb-1">
                  Material escolar
                </h3>
                <p className="text-sm text-navy-light">
                  Todo para la vuelta al cole
                </p>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-sage/10 rounded-2xl p-6 border border-sage/20 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-sage/20 rounded-xl flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-sage-dark" />
                </div>
                <h3 className="font-semibold text-navy mb-1">
                  Papelería creativa
                </h3>
                <p className="text-sm text-navy-light">
                  Scrapbooking, lettering y más
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-cream-dark/50 hover:shadow-md transition-shadow">
                <div className="text-4xl font-display font-bold text-coral/20 mb-2">
                  25+
                </div>
                <p className="text-sm font-medium text-navy">
                  Años cuidando cada detalle
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
          <span className="text-xs text-navy-light font-medium uppercase tracking-widest">
            Descubre más
          </span>
          <ArrowDown className="w-4 h-4 text-coral animate-bounce" />
        </div>
      </div>
    </section>
  )
}
