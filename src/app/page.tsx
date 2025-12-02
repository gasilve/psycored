import Link from 'next/link'
import {
  BookOpen,
  MessageCircle,
  Music,
  Calculator,
  Phone,
  Video,
  GraduationCap,
  ShoppingBag,
  Bot,
  Shield,
  Heart,
  Users,
  Headphones,
  Library,
  ArrowRight,
  Sparkles,
  Star,
} from 'lucide-react'

const features = [
  {
    title: 'Artículos',
    description: 'Información basada en evidencia sobre sustancias y reducción de daños',
    icon: BookOpen,
    href: '/articulos',
    color: 'bg-purple-600',
  },
  {
    title: 'Psycoteca',
    description: 'Biblioteca de libros sobre chamanismo, psicodelia y más',
    icon: Library,
    href: '/psycoteca',
    color: 'bg-blue-600',
  },
  {
    title: 'Foro',
    description: 'Comunidad para compartir experiencias y hacer preguntas',
    icon: MessageCircle,
    href: '/foro',
    color: 'bg-green-600',
  },
  {
    title: 'Cursos',
    description: 'Aprende sobre reducción de daños, tripsitting y más',
    icon: GraduationCap,
    href: '/cursos',
    color: 'bg-yellow-600',
  },
  {
    title: 'Videos',
    description: 'Documentales, conferencias y contenido educativo',
    icon: Video,
    href: '/videos',
    color: 'bg-red-600',
  },
  {
    title: 'Música',
    description: 'Música psicodélica, ambient y frecuencias de sanación',
    icon: Headphones,
    href: '/musica',
    color: 'bg-pink-600',
  },
  {
    title: 'Musicoterapia',
    description: 'Frecuencias de sanación para bienestar físico y mental',
    icon: Music,
    href: '/musicoterapia',
    color: 'bg-indigo-600',
  },
  {
    title: 'Calculadoras',
    description: 'Calculadoras de dosis de THC y CBD',
    icon: Calculator,
    href: '/calculadoras',
    color: 'bg-orange-600',
  },
  {
    title: 'Recursos',
    description: 'Teléfonos útiles y centros de ayuda',
    icon: Phone,
    href: '/recursos',
    color: 'bg-cyan-600',
  },
  {
    title: 'Marketplace',
    description: 'Compra y vende productos de la comunidad',
    icon: ShoppingBag,
    href: '/marketplace',
    color: 'bg-emerald-600',
  },
]

const principles = [
  {
    icon: Shield,
    title: 'Sin Juicios',
    description: 'No juzgamos. Informamos para que tomes decisiones más seguras.',
    color: 'text-purple-400',
    bg: 'bg-purple-600/10',
  },
  {
    icon: BookOpen,
    title: 'Basado en Evidencia',
    description: 'Información respaldada por investigación científica actual.',
    color: 'text-green-400',
    bg: 'bg-green-600/10',
  },
  {
    icon: Heart,
    title: 'Cuidado Colectivo',
    description: 'Una comunidad que se cuida entre sí.',
    color: 'text-pink-400',
    bg: 'bg-pink-600/10',
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Conectá con personas que comparten tus intereses.',
    color: 'text-blue-400',
    bg: 'bg-blue-600/10',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-gray-950 to-pink-900/20" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        
        <div className="relative container-custom py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-600/30 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">Comunidad de Reducción de Daños</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
              <span className="text-purple-400">Psyco</span>
              <span className="text-white">red</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-4">
              Reducción de Daños y Cuidado Colectivo
            </p>
            
            <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-lg">
              Información sobre drogas psicoactivas, fitoterapia, comunidad, 
              y recursos de apoyo. Porque decidir informado es decidir mejor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/articulos" className="btn-primary text-lg px-8 py-3">
                <BookOpen className="w-5 h-5" />
                Explorar Artículos
              </Link>
              <Link href="/chat" className="btn-secondary text-lg px-8 py-3">
                <Bot className="w-5 h-5" />
                Hablar con IA
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">100+</div>
                <div className="text-gray-500 text-sm">Artículos</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
                <div className="text-gray-500 text-sm">Libros</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white">1000+</div>
                <div className="text-gray-500 text-sm">Miembros</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principios */}
      <section className="section bg-gray-900/50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="text-center p-6"
              >
                <div className={`w-16 h-16 ${principle.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <principle.icon className={`w-8 h-8 ${principle.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{principle.title}</h3>
                <p className="text-gray-400">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Explora Psycored</h2>
            <p className="section-subtitle mx-auto">
              Todo lo que necesitás para informarte, aprender y conectar con la comunidad.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="card-hover p-5 group"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-2">
                  {feature.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Chat IA CTA */}
      <section className="section bg-gradient-to-r from-purple-900/30 via-gray-950 to-pink-900/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Bot className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="section-title">¿Tenés preguntas?</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Nuestro asistente de IA está entrenado en reducción de daños 
              y puede responder tus dudas de forma confidencial y sin juicios.
            </p>
            <Link href="/chat" className="btn-primary text-lg px-8 py-4">
              <MessageCircle className="w-6 h-6" />
              Iniciar Conversación
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cursos Featured */}
      <section className="section">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="section-title">Cursos Destacados</h2>
              <p className="text-gray-400">Aprende de expertos en reducción de daños</p>
            </div>
            <Link href="/cursos" className="btn-ghost">
              Ver todos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-hover">
                <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  <GraduationCap className="w-12 h-12 text-purple-400/50" />
                </div>
                <div className="p-5">
                  <div className="badge-green mb-3">Gratis</div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Introducción a la Reducción de Daños
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    Aprende los principios básicos de la reducción de daños.
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">12 lecciones</span>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-4 h-4 fill-current" />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comunidad CTA */}
      <section className="section bg-gray-900/50">
        <div className="container-custom">
          <div className="card p-8 md:p-12 text-center bg-gradient-to-br from-gray-900 to-gray-950">
            <Users className="w-16 h-16 text-purple-400 mx-auto mb-6" />
            <h2 className="section-title">Unite a la comunidad</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Conectá con personas que comparten tus intereses, participá en el foro,
              ganá puntos y desbloquea badges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn-primary text-lg px-8 py-3">
                Crear cuenta gratis
              </Link>
              <Link href="/foro" className="btn-secondary text-lg px-8 py-3">
                Explorar el foro
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
