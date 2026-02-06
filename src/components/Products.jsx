import { ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Material escolar',
    subtitle: 'Vuelta al cole',
    description: 'Mochilas, estuches, cuadernos, agendas y todo lo esencial.',
    image:
      'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&h=400&fit=crop',
    color: 'from-sage/80 to-sage-dark/90',
    tag: 'Popular',
  },
  {
    title: 'Impresión y copistería',
    subtitle: 'Calidad profesional',
    description: 'Fotocopias, impresión digital, plotter y acabados.',
    image:
      'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=600&h=400&fit=crop',
    color: 'from-coral/80 to-coral-dark/90',
    tag: 'Servicio estrella',
  },
  {
    title: 'Papelería creativa',
    subtitle: 'Para mentes creativas',
    description: 'Washi tape, rotuladores brush, papeles decorativos y más.',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
    color: 'from-sand-dark/80 to-sand-dark/95',
    tag: 'Tendencia',
  },
  {
    title: 'Oficina y empresa',
    subtitle: 'Para profesionales',
    description: 'Archivadores, papel, sobres, tóner y suministros.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
    color: 'from-navy/80 to-navy/95',
    tag: 'Empresas',
  },
  {
    title: 'Regalos originales',
    subtitle: 'Detalles que enamoran',
    description: 'Tarjetas, envoltorios, bolsas y detalles personalizados.',
    image:
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&h=400&fit=crop',
    color: 'from-coral/70 to-sage-dark/90',
    tag: 'Novedades',
  },
  {
    title: 'Bellas artes',
    subtitle: 'Para artistas',
    description: 'Lienzos, pinturas, pinceles y material de dibujo técnico.',
    image:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop',
    color: 'from-sage/70 to-navy/90',
    tag: 'Especializado',
  },
]

export default function Products() {
  return (
    <section id="productos" className="py-20 md:py-28 bg-cream/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-coral font-semibold text-sm uppercase tracking-widest">
            Nuestras categorías
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mt-3 mb-4">
            Explora nuestro catálogo
          </h2>
          <p className="text-navy-light text-lg">
            Miles de productos organizados para que encuentres lo que buscas
            rápidamente.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color}`} />

              <div className="absolute top-4 left-4">
                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {cat.tag}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-sm font-medium text-white/70 mb-1">
                  {cat.subtitle}
                </p>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-white/80 mb-3 line-clamp-2">
                  {cat.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 group-hover:gap-3 transition-all">
                  Ver productos
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
