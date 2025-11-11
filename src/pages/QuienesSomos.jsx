import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Church, Heart, Star, Users } from 'lucide-react'

export default function QuienesSomos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <Church className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Quiénes Somos
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Conoce nuestra historia, misión, visión y los valores que nos guían
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Fe</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Comunidad</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="w-5 h-5" />
                <span>Propósito</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 py-16">
        {/* Misión y Visión */}
        <section className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-primary-500 text-2xl">🎯</span>
                </div>
                <CardTitle className="text-2xl text-primary-500">Nuestra Misión</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Hacer discípulos de Cristo a través de la enseñanza de la Palabra, 
                  el compañerismo cristiano y el servicio a nuestra comunidad, 
                  transformando vidas para la gloria de Dios.
                </p>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-secondary-600 text-2xl">👁️</span>
                </div>
                <CardTitle className="text-2xl text-primary-500">Nuestra Visión</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  Ser una iglesia que impacte a Santa Anita y más allá, 
                  siendo un hogar espiritual donde cada persona experimente 
                  el amor transformador de Cristo y encuentre su propósito.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Historia */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">Nuestra Historia</Badge>
            <h2 className="text-3xl font-bold text-gray-900">
              Caminando Juntos desde el Principio
            </h2>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-primary-500">Una Historia de Fe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                La Iglesia Alianza Cristiana y Misionera de Santa Anita nació del corazón 
                de Dios para esta comunidad. Desde nuestros primeros pasos, hemos sido 
                testigos de Su fidelidad y amor incondicional.
              </p>
              <p className="text-gray-700 leading-relaxed">
                A través de los años, hemos visto familias restauradas, vidas transformadas 
                y una comunidad que crece en fe y amor. Cada testimonio es una muestra 
                del poder de Dios obrando en nuestro medio.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hoy continuamos con el mismo llamado: ser luz en Santa Anita y llevar 
                la esperanza de Cristo a cada rincón de nuestra comunidad.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Valores */}
        <section>
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4">Nuestros Valores</Badge>
            <h2 className="text-3xl font-bold text-gray-900">
              Lo que Nos Define
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">📖 Palabra de Dios</h3>
                <p className="text-gray-600">Creemos que la Biblia es nuestra autoridad final y guía para la vida.</p>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">❤️ Amor Incondicional</h3>
                <p className="text-gray-600">Amamos sin condiciones, como Cristo nos amó primero.</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">🤝 Comunidad</h3>
                <p className="text-gray-600">Valoramos las relaciones auténticas y el cuidado mutuo.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">🌍 Misión Global</h3>
                <p className="text-gray-600">Compartimos el evangelio localmente y hasta lo último de la tierra.</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">🙏 Oración</h3>
                <p className="text-gray-600">Dependemos de Dios a través de una vida de oración constante.</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-lg text-primary-500 mb-2">⭐ Excelencia</h3>
                <p className="text-gray-600">Hacemos todo para la gloria de Dios con excelencia y integridad.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}