import Link from 'next/link'
import { Heart, Github, Twitter, Instagram, Mail } from 'lucide-react'

const footerLinks = {
  contenido: [
    { name: 'Artículos', href: '/articulos' },
    { name: 'Psycoteca', href: '/psycoteca' },
    { name: 'Videos', href: '/videos' },
    { name: 'Música', href: '/musica' },
    { name: 'Cursos', href: '/cursos' },
  ],
  comunidad: [
    { name: 'Foro', href: '/foro' },
    { name: 'Chat IA', href: '/chat' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Recursos', href: '/recursos' },
  ],
  herramientas: [
    { name: 'Calculadora THC', href: '/calculadoras' },
    { name: 'Musicoterapia', href: '/musicoterapia' },
    { name: 'Teléfonos útiles', href: '/recursos' },
  ],
  legal: [
    { name: 'Sobre nosotros', href: '/about' },
    { name: 'Términos', href: '/terminos' },
    { name: 'Privacidad', href: '/privacidad' },
    { name: 'Contacto', href: '/contacto' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800">
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-bold">
                <span className="text-purple-400">Psyco</span>
                <span className="text-white">red</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm mb-4">
              Reducción de Daños y Cuidado Colectivo
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="mailto:hola@psycored.com" className="text-gray-500 hover:text-purple-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contenido</h3>
            <ul className="space-y-2">
              {footerLinks.contenido.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Comunidad</h3>
            <ul className="space-y-2">
              {footerLinks.comunidad.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Herramientas</h3>
            <ul className="space-y-2">
              {footerLinks.herramientas.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-500 hover:text-white text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Psycored. Hecho con{' '}
              <Heart className="w-4 h-4 inline text-red-500" /> en Argentina.
            </p>
            <p className="text-gray-600 text-xs text-center">
              La información en este sitio es solo para fines educativos.
              En caso de emergencia, llamá al <strong className="text-white">107</strong>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
