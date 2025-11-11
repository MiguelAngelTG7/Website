import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useState } from 'react'
import siteConfig from '@/data/config'

export default function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'Inicio' },
    { path: '/quienes-somos', label: 'Quiénes Somos' },
    { path: '/eventos', label: 'Eventos' },
    { path: '/devocionales', label: 'Devocionales' },
    { path: '/ministerios', label: 'Ministerios' },
    { path: '/recursos', label: 'Recursos' },
    { path: '/aportes', label: 'Aportes' },
    { path: '/peticiones', label: 'Oración' },
    { path: '/contacto', label: 'Contacto' }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">IA</span>
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-primary-500 text-xl">
                {siteConfig.church.name}
              </div>
              <div className="text-sm text-gray-500 -mt-1">
                {siteConfig.church.tagline}
              </div>
            </div>
            <div className="sm:hidden">
              <div className="font-display font-bold text-primary-500 text-lg">
                IACYM
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center flex-1 px-4">
            <div className="flex items-center space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive(item.path)
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden ml-4 p-2 rounded-md text-gray-600 hover:text-primary-600 hover:bg-gray-50 flex-shrink-0"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* En Vivo Bar - Línea debajo del menú */}
        <div className="hidden lg:block bg-red-50 border-t border-red-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center py-2">
              <Link 
                to="/transmisiones"
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors font-medium text-sm"
              >
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Transmisión En Vivo - Únete Ahora
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t bg-gray-50">
            <div className="space-y-1">
              {/* Botón En Vivo para móvil */}
              <Link 
                to="/transmisiones"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 mx-4 mb-4 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
              >
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                🔴 En Vivo
              </Link>
              
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive(item.path)
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-primary-600 hover:bg-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}