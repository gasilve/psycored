'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Menu,
  X,
  BookOpen,
  MessageCircle,
  Music,
  Calculator,
  Phone,
  Video,
  GraduationCap,
  ShoppingBag,
  User,
  LogIn,
  Home,
  Library,
  Headphones,
} from 'lucide-react'

const navigation = [
  { name: 'Inicio', href: '/', icon: Home },
  { name: 'Artículos', href: '/articulos', icon: BookOpen },
  { name: 'Psycoteca', href: '/psycoteca', icon: Library },
  { name: 'Foro', href: '/foro', icon: MessageCircle },
  { name: 'Cursos', href: '/cursos', icon: GraduationCap },
  { name: 'Videos', href: '/videos', icon: Video },
  { name: 'Música', href: '/musica', icon: Headphones },
  { name: 'Musicoterapia', href: '/musicoterapia', icon: Music },
  { name: 'Calculadoras', href: '/calculadoras', icon: Calculator },
  { name: 'Recursos', href: '/recursos', icon: Phone },
  { name: 'Marketplace', href: '/marketplace', icon: ShoppingBag },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Mostrar menos items en desktop, el resto en menú
  const mainNav = navigation.slice(0, 6)
  const moreNav = navigation.slice(6)

  return (
    <nav className="sticky top-0 z-50 glass border-b border-gray-800/50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold">
              <span className="text-purple-400">Psyco</span>
              <span className="text-white">red</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-600/20 text-purple-400'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
            
            {/* Dropdown para más */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                Más ▾
              </button>
              <div className="absolute top-full right-0 mt-1 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {moreNav.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 first:rounded-t-lg last:rounded-b-lg"
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* User Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/chat" className="btn-ghost text-sm">
              Chat IA
            </Link>
            <Link href="/login" className="btn-secondary text-sm">
              <LogIn className="w-4 h-4" />
              Entrar
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-800 bg-gray-950">
          <div className="container-custom py-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== '/' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-600/20 text-purple-400'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              )
            })}
            <div className="border-t border-gray-800 pt-4 mt-4 space-y-2">
              <Link
                href="/chat"
                onClick={() => setIsOpen(false)}
                className="block w-full btn-secondary text-center"
              >
                Chat IA
              </Link>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="block w-full btn-primary text-center"
              >
                Entrar
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
