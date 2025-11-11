import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Video, Radio, Globe, Users } from 'lucide-react'

export default function Transmisiones() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <Video className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transmisiones en Vivo
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Únete a nosotros desde donde estés - adoración sin fronteras
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Radio className="w-5 h-5" />
                <span>En Vivo</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Globe className="w-5 h-5" />
                <span>Online</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Comunidad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* En Vivo Ahora */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <Badge variant="destructive" className="mb-4">🔴 EN VIVO AHORA</Badge>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Servicio Dominical
            </h2>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-0">
              <div className="aspect-video bg-gray-100 rounded-t-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📺</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Transmisión en Vivo
                  </h3>
                  <p className="text-gray-600 mb-4">
                    El servicio comenzará pronto
                  </p>
                  <div className="space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      📘 Ver en Facebook
                    </Button>
                    <Button variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                      📺 Ver en YouTube
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Horarios */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">Horarios de Transmisión</Badge>
            <h2 className="text-3xl font-bold text-gray-900">
              No te pierdas nuestros servicios
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-500 text-2xl">🙏</span>
                </div>
                <CardTitle className="text-primary-500">Domingo</CardTitle>
                <CardDescription>Servicio Principal</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">9:00 AM</p>
                <p className="text-gray-600 mb-4">Adoración y Predicación</p>
                <Button size="sm" variant="outline" className="w-full">
                  Recordarme
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-secondary-600 text-2xl">📖</span>
                </div>
                <CardTitle className="text-primary-500">Miércoles</CardTitle>
                <CardDescription>Estudio Bíblico</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">7:00 PM</p>
                <p className="text-gray-600 mb-4">Crecimiento Espiritual</p>
                <Button size="sm" variant="outline" className="w-full">
                  Recordarme
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-500 text-2xl">🎵</span>
                </div>
                <CardTitle className="text-primary-500">Viernes</CardTitle>
                <CardDescription>Noche de Adoración</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">7:30 PM</p>
                <p className="text-gray-600 mb-4">Música y Oración</p>
                <Button size="sm" variant="outline" className="w-full">
                  Recordarme
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}