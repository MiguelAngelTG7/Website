import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Home as HomeIcon, Heart, Users, Star } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <HomeIcon className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bienvenido a Casa
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              IACYM Santa Anita - Una comunidad de fe, esperanza y amor donde todos tienen un lugar
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Fe</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Familia</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="w-5 h-5" />
                <span>Propósito</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Servicios */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Próximos Servicios</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Únete a Nosotros
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Te esperamos cada semana para adorar juntos y crecer en comunidad
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-500 text-2xl">🙏</span>
                </div>
                <CardTitle className="text-primary-500">Domingo</CardTitle>
                <CardDescription>Servicio Principal</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">9:00 AM</p>
                <p className="text-gray-600">Adoración, Palabra y Comunión</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-secondary-600 text-2xl">📖</span>
                </div>
                <CardTitle className="text-primary-500">Miércoles</CardTitle>
                <CardDescription>Estudio Bíblico</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">7:00 PM</p>
                <p className="text-gray-600">Crecimiento espiritual en grupo</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-500 text-2xl">👥</span>
                </div>
                <CardTitle className="text-primary-500">Sábado</CardTitle>
                <CardDescription>Grupos de Hogar</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-gray-900 mb-2">6:00 PM</p>
                <p className="text-gray-600">Comunión íntima y oración</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Ministerios */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Ministerios</Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Forma Parte del Propósito
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Descubre tu llamado y sirve con tus dones y talentos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Adoración', 'Niños', 'Jóvenes', 'Evangelismo'].map((ministerio, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-primary-500">{ministerio}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full">
                    Más información
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}