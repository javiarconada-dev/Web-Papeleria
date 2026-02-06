import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const info = [
  {
    icon: MapPin,
    title: 'Dirección',
    lines: ['Calle Mayor, 12', '28001 Madrid'],
  },
  {
    icon: Phone,
    title: 'Teléfono',
    lines: ['910 123 456', '650 987 321'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@eltrazo.es', 'pedidos@eltrazo.es'],
  },
  {
    icon: Clock,
    title: 'Horario',
    lines: [
      'Lun - Vie: 9:30 - 14:00',
      'Tardes: 17:00 - 20:30',
      'Sáb: 10:00 - 14:00',
    ],
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info */}
          <div>
            <span className="text-coral-light font-semibold text-sm uppercase tracking-widest">
              Contacto
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
              Estamos cerca de ti
            </h2>
            <p className="text-white/60 text-lg mb-10 max-w-md">
              Pásate por la tienda, llámanos o escríbenos. Estaremos encantados
              de ayudarte con lo que necesites.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {info.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-coral-light" />
                      </div>
                      <h3 className="font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <div className="ml-[52px]">
                      {item.lines.map((line) => (
                        <p key={line} className="text-white/60 text-sm">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white/10">
            <h3 className="font-display text-xl font-semibold text-white mb-6">
              Envíanos un mensaje
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white/70 mb-1.5"
                  >
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Tu nombre"
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-coral/50 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white/70 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="tu@email.com"
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-coral/50 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-white/70 mb-1.5"
                >
                  Asunto
                </label>
                <select
                  id="subject"
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-coral/50 focus:border-transparent transition-all"
                >
                  <option value="" className="text-navy">
                    Selecciona un asunto
                  </option>
                  <option value="presupuesto" className="text-navy">
                    Solicitar presupuesto
                  </option>
                  <option value="pedido" className="text-navy">
                    Consulta sobre un pedido
                  </option>
                  <option value="copisteria" className="text-navy">
                    Servicio de copistería
                  </option>
                  <option value="otro" className="text-navy">
                    Otro
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-white/70 mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-coral/50 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-coral text-white py-3.5 rounded-xl font-semibold hover:bg-coral-dark transition-colors"
              >
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="mt-16 rounded-2xl overflow-hidden border border-white/10 h-64 md:h-80">
          <iframe
            title="Ubicación de El Trazo"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.223!2d-3.7037902!3d40.4167754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287d4e0f6e6b%3A0x40463fd1a9300!2sCalle%20Mayor%2C%20Madrid!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
