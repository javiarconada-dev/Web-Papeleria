import { useState } from 'react'
import { ArrowRight, X, ShoppingBag } from 'lucide-react'

function productImage(emoji, bg1, bg2) {
  return 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">
      <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:${bg1}"/><stop offset="100%" style="stop-color:${bg2}"/></linearGradient></defs>
      <rect width="300" height="300" fill="url(#g)" rx="0"/>
      <text x="150" y="160" text-anchor="middle" font-size="72">${emoji}</text>
    </svg>`
  )
}

const categories = [
  {
    title: 'Material escolar',
    subtitle: 'Vuelta al cole',
    description: 'Mochilas, estuches, cuadernos, agendas y todo lo esencial.',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=600&h=400&fit=crop',
    color: 'from-sage/80 to-sage-dark/90',
    tag: 'Popular',
    products: [
      { name: 'Mochila escolar ergonómica', price: '34,95 €', image: productImage('🎒', '#81B29A', '#5A9279') },
      { name: 'Pack 5 cuadernos Oxford A4', price: '12,50 €', image: productImage('📓', '#81B29A', '#6BA58A') },
      { name: 'Estuche doble cremallera', price: '8,95 €', image: productImage('✏️', '#93C5A8', '#5A9279') },
      { name: 'Agenda escolar 2025/26', price: '6,90 €', image: productImage('📅', '#6BA58A', '#4A8269') },
      { name: 'Caja 24 lápices de colores', price: '6,25 €', image: productImage('🖍️', '#81B29A', '#5A9279') },
      { name: 'Calculadora científica', price: '15,95 €', image: productImage('🔢', '#93C5A8', '#4A8269') },
    ],
  },
  {
    title: 'Impresión y copistería',
    subtitle: 'Calidad profesional',
    description: 'Fotocopias, impresión digital, plotter y acabados.',
    image: 'https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?w=600&h=400&fit=crop',
    color: 'from-coral/80 to-coral-dark/90',
    tag: 'Servicio estrella',
    products: [
      { name: 'Fotocopia B/N A4', price: '0,04 €', image: productImage('🖨️', '#E07A5F', '#C4614A') },
      { name: 'Impresión color A4', price: '0,15 €', image: productImage('🌈', '#E8937D', '#C4614A') },
      { name: 'Encuadernación en espiral', price: '2,50 €', image: productImage('📚', '#E07A5F', '#B5503D') },
      { name: 'Impresión plotter A0', price: '8,00 €', image: productImage('📐', '#C4614A', '#A84535') },
      { name: 'Plastificado A4', price: '1,50 €', image: productImage('📄', '#E8937D', '#E07A5F') },
      { name: 'Tarjetas de visita (100 uds)', price: '15,00 €', image: productImage('💼', '#E07A5F', '#B5503D') },
    ],
  },
  {
    title: 'Papelería creativa',
    subtitle: 'Para mentes creativas',
    description: 'Washi tape, rotuladores brush, papeles decorativos y más.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
    color: 'from-sand-dark/80 to-sand-dark/95',
    tag: 'Tendencia',
    products: [
      { name: 'Set 10 washi tapes pastel', price: '9,95 €', image: productImage('🎨', '#F2CC8F', '#D4AD6A') },
      { name: 'Rotuladores brush Tombow', price: '18,50 €', image: productImage('🖌️', '#E8C07A', '#D4AD6A') },
      { name: 'Papel scrapbooking A4', price: '7,90 €', image: productImage('✂️', '#F2CC8F', '#C49A5C') },
      { name: 'Pegatinas bullet journal', price: '3,25 €', image: productImage('⭐', '#D4AD6A', '#C49A5C') },
      { name: 'Kit lettering principiantes', price: '14,95 €', image: productImage('🖊️', '#F2CC8F', '#D4AD6A') },
      { name: 'Acuarelas portátiles 24 colores', price: '12,50 €', image: productImage('💧', '#E8C07A', '#C49A5C') },
    ],
  },
  {
    title: 'Oficina y empresa',
    subtitle: 'Para profesionales',
    description: 'Archivadores, papel, sobres, tóner y suministros.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
    color: 'from-navy/80 to-navy/95',
    tag: 'Empresas',
    products: [
      { name: 'Resma papel A4 (500 hojas)', price: '5,50 €', image: productImage('📃', '#3D405B', '#565A78') },
      { name: 'Archivador AZ lomo ancho', price: '3,90 €', image: productImage('📁', '#565A78', '#3D405B') },
      { name: 'Bolígrafos Bic pack 10 uds', price: '4,50 €', image: productImage('🖊️', '#3D405B', '#4A4E6D') },
      { name: 'Caja 500 sobres americanos', price: '18,50 €', image: productImage('✉️', '#4A4E6D', '#3D405B') },
      { name: 'Grapadora metálica', price: '7,95 €', image: productImage('🔧', '#565A78', '#3D405B') },
      { name: 'Pack post-it colores (12 blocs)', price: '9,90 €', image: productImage('📝', '#3D405B', '#565A78') },
    ],
  },
  {
    title: 'Regalos originales',
    subtitle: 'Detalles que enamoran',
    description: 'Tarjetas, envoltorios, bolsas y detalles personalizados.',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&h=400&fit=crop',
    color: 'from-coral/70 to-sage-dark/90',
    tag: 'Novedades',
    products: [
      { name: 'Tarjeta felicitación artesanal', price: '3,95 €', image: productImage('💌', '#E07A5F', '#81B29A') },
      { name: 'Papel de regalo premium', price: '4,50 €', image: productImage('🎁', '#D4896F', '#6FA88E') },
      { name: 'Bolsa regalo kraft decorada', price: '2,25 €', image: productImage('🛍️', '#C4785A', '#81B29A') },
      { name: 'Set escritura elegante', price: '19,95 €', image: productImage('🖋️', '#E07A5F', '#5A9279') },
      { name: 'Taza personalizable', price: '9,95 €', image: productImage('☕', '#D4896F', '#81B29A') },
      { name: 'Vela aromática artesanal', price: '8,95 €', image: productImage('🕯️', '#E07A5F', '#6FA88E') },
    ],
  },
  {
    title: 'Bellas artes',
    subtitle: 'Para artistas',
    description: 'Lienzos, pinturas, pinceles y material de dibujo técnico.',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop',
    color: 'from-sage/70 to-navy/90',
    tag: 'Especializado',
    products: [
      { name: 'Lienzo algodón 40x50 cm', price: '8,95 €', image: productImage('🖼️', '#81B29A', '#3D405B') },
      { name: 'Set acrílicos 12 colores', price: '14,50 €', image: productImage('🎨', '#6FA88E', '#4A4E6D') },
      { name: 'Pack 10 pinceles variados', price: '11,90 €', image: productImage('🖌️', '#81B29A', '#565A78') },
      { name: 'Bloc dibujo técnico A3', price: '6,75 €', image: productImage('📏', '#5A9279', '#3D405B') },
      { name: 'Caja acuarelas 24 pastillas', price: '22,00 €', image: productImage('💧', '#81B29A', '#4A4E6D') },
      { name: 'Caballete de mesa plegable', price: '18,50 €', image: productImage('🗂️', '#6FA88E', '#3D405B') },
    ],
  },
]

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState(null)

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
              onClick={() => setSelectedCategory(cat)}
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

      {/* Modal de productos */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCategory(null)}
        >
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" />

          <div
            className="relative bg-cream rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cabecera */}
            <div className="relative h-40 sm:h-48 overflow-hidden">
              <img
                src={selectedCategory.image}
                alt={selectedCategory.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${selectedCategory.color}`} />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {selectedCategory.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-3">
                  {selectedCategory.title}
                </h3>
                <p className="text-white/80 text-sm mt-1">{selectedCategory.description}</p>
              </div>
              <button
                onClick={() => setSelectedCategory(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white rounded-full p-2 hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid de productos */}
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-12rem)]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {selectedCategory.products.map((product) => (
                  <div
                    key={product.name}
                    className="group/card bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <h4 className="text-navy font-medium text-sm leading-tight mb-2 line-clamp-2">
                        {product.name}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-coral font-bold text-lg">
                          {product.price}
                        </span>
                        <span className="bg-sage/10 text-sage-dark p-1.5 rounded-lg">
                          <ShoppingBag className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <p className="text-navy-light text-sm">
                  Estos son algunos de nuestros productos destacados. Visítanos en tienda para ver todo el catálogo.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
