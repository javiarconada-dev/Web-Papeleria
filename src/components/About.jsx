import { Heart, Users, Clock, Award } from 'lucide-react'

const stats = [
  { icon: Clock, value: '25+', label: 'Años en el barrio' },
  { icon: Users, value: '3.000+', label: 'Familias confían en nosotros' },
  { icon: Heart, value: '100%', label: 'Atención personalizada' },
  { icon: Award, value: '2ª gen.', label: 'Negocio familiar' },
]

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&h=530&fit=crop"
                    alt="Productos de papelería"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-coral p-6 text-white">
                  <p className="font-display text-2xl font-bold mb-1">
                    Desde 1998
                  </p>
                  <p className="text-coral-light text-sm">
                    En la calle Mayor, 12
                  </p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl bg-sage/10 p-6 border border-sage/20">
                  <p className="font-display text-lg font-semibold text-navy mb-2">
                    &ldquo;Lo que no tengamos, te lo buscamos&rdquo;
                  </p>
                  <p className="text-sm text-navy-light">
                    — Carmen, fundadora
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1557154683-264bf969e849?w=400&h=530&fit=crop"
                    alt="Interior de una papelería"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-coral font-semibold text-sm uppercase tracking-widest">
              Sobre nosotros
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mt-3 mb-6">
              Más que una papelería, somos parte del barrio
            </h2>
            <div className="space-y-4 text-navy-light leading-relaxed">
              <p>
                <strong className="text-navy">El Trazo</strong> nació en 1998
                de la mano de Carmen y Paco, con la ilusión de crear un espacio
                donde vecinos, estudiantes y profesionales encontraran todo lo
                que necesitan sin salir del barrio.
              </p>
              <p>
                Hoy, la segunda generación sigue al frente del negocio con la
                misma filosofía de siempre: <strong className="text-navy">cercanía, buen trato y un servicio
                personalizado</strong> que las grandes superficies no pueden ofrecer.
              </p>
              <p>
                Conocemos a nuestros clientes por su nombre. Sabemos qué
                cuadernos prefiere cada niño del colegio de enfrente, qué papel
                necesita el arquitecto de la esquina y cuántas copias encarga la
                gestoría del segundo piso cada viernes.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="bg-cream/60 rounded-xl p-4 border border-cream-dark/50"
                  >
                    <Icon className="w-5 h-5 text-coral mb-2" />
                    <p className="font-display text-2xl font-bold text-navy">
                      {stat.value}
                    </p>
                    <p className="text-sm text-navy-light mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
