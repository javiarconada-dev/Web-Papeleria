import { PenLine, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <PenLine className="w-6 h-6 text-coral" />
              <span className="font-display text-xl font-bold text-white">
                El Trazo
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Tu papelería de confianza en el barrio. Material escolar, oficina,
              copistería y mucho más.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-coral transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-coral transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {[
                'Copistería',
                'Encuadernación',
                'Impresión digital',
                'Plastificados',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#servicios"
                    className="text-white/50 text-sm hover:text-coral transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">
              Categorías
            </h4>
            <ul className="space-y-2.5">
              {[
                'Material escolar',
                'Material de oficina',
                'Papelería creativa',
                'Regalos',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#productos"
                    className="text-white/50 text-sm hover:text-coral transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">
              Información
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Sobre nosotros', href: '#nosotros' },
                { label: 'Contacto', href: '#contacto' },
                { label: 'Política de privacidad', href: '#' },
                { label: 'Aviso legal', href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white/50 text-sm hover:text-coral transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} El Trazo — Papelería &amp;
            Copistería. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs">
            Javier Martin Arconada
          </p>
        </div>
      </div>
    </footer>
  )
}
