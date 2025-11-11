import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import siteConfig from '@/data/config'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-500 text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Información de la Iglesia */}
          <div className="col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-primary-500 font-bold text-sm">IA</span>
              </div>
              <div>
                <div className="font-display font-bold text-lg">
                  {siteConfig.church.name}
                </div>
                <div className="text-sm opacity-75">
                  {siteConfig.church.tagline}
                </div>
              </div>
            </div>
            <p className="text-sm opacity-75 mb-4 leading-relaxed">
              {siteConfig.church.description}
            </p>
            
            {/* Redes Sociales */}
            <div className="flex space-x-3">
              <Button size="sm" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-500">
                📘 Facebook
              </Button>
              <Button size="sm" variant="outline" className="text-white border-white hover:bg-white hover:text-primary-500">
                📺 YouTube
              </Button>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="opacity-75 hover:opacity-100 transition-opacity">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/quienes-somos" className="opacity-75 hover:opacity-100 transition-opacity">
                  Quiénes Somos
                </Link>
              </li>
              <li>
                <Link to="/transmisiones" className="opacity-75 hover:opacity-100 transition-opacity">
                  Transmisiones
                </Link>
              </li>
              <li>
                <Link to="/eventos" className="opacity-75 hover:opacity-100 transition-opacity">
                  Eventos
                </Link>
              </li>
              <li>
                <Link to="/ministerios" className="opacity-75 hover:opacity-100 transition-opacity">
                  Ministerios
                </Link>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/devocionales" className="opacity-75 hover:opacity-100 transition-opacity">
                  Devocionales
                </Link>
              </li>
              <li>
                <Link to="/recursos" className="opacity-75 hover:opacity-100 transition-opacity">
                  Descargas
                </Link>
              </li>
              <li>
                <Link to="/aportes" className="opacity-75 hover:opacity-100 transition-opacity">
                  Aportes
                </Link>
              </li>
              <li>
                <Link to="/peticiones" className="opacity-75 hover:opacity-100 transition-opacity">
                  Peticiones de Oración
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contáctanos</h4>
            <div className="space-y-2 text-sm opacity-75">
              <div className="flex items-start space-x-2">
                <span>📍</span>
                <div>
                  <p>{siteConfig.contact.address.street}</p>
                  <p>{siteConfig.contact.address.district}, {siteConfig.contact.address.city}, {siteConfig.contact.address.country}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span>📞</span>
                <p>{siteConfig.contact.phone}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <span>✉️</span>
                <p>{siteConfig.contact.email}</p>
              </div>

              <div className="flex items-center space-x-2">
                <span>💬</span>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-white border-white hover:bg-white hover:text-primary-500 mt-2"
                  onClick={() => window.open(siteConfig.social.whatsapp, '_blank')}
                >
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
          <div>
            © {currentYear} {siteConfig.church.name}. Todos los derechos reservados.
          </div>
          <div className="mt-2 md:mt-0">
            <span>Hecho con ❤️ para la gloria de Dios</span>
          </div>
        </div>
      </div>
    </footer>
  )
}