import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { BookOpen, Heart, Star, Clock } from 'lucide-react'
import devocionalesData from '@/data/devocionales.json'

export default function Devocionales() {
  const [devocionales, setDevocionales] = useState([])
  const [devocionalSeleccionado, setDevocionalSeleccionado] = useState(null)
  const [mostrarCompleto, setMostrarCompleto] = useState(false)

  useEffect(() => {
    setDevocionales(devocionalesData)
  }, [])

  const formatearFecha = (fecha) => {
    const date = new Date(fecha)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const obtenerIconoCategoria = (categoria) => {
    const iconos = {
      fidelidad: '🛡️',
      oracion: '🙏',
      proposito: '🎯',
      gracia: '💝',
      comunidad: '🤝',
      paciencia: '⏰'
    }
    return iconos[categoria] || '📖'
  }

  const devocionalesFeatured = devocionales.filter(d => d.featured)
  const devocionalesRecientes = devocionales
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6)

  const abrirDevocional = (devocional) => {
    setDevocionalSeleccionado(devocional)
    setMostrarCompleto(true)
  }

  const cerrarDevocional = () => {
    setDevocionalSeleccionado(null)
    setMostrarCompleto(false)
  }

  const compartirDevocional = (devocional) => {
    const mensaje = `📖 *${devocional.title}*\n\n"${devocional.verse}" - ${devocional.reference}\n\n${devocional.excerpt}\n\n¡Bendiciones! 🙏`
    window.open(`https://wa.me/?text=${encodeURIComponent(mensaje)}`, '_blank')
  }

  if (mostrarCompleto && devocionalSeleccionado) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Botón Volver */}
          <Button 
            variant="outline" 
            onClick={cerrarDevocional}
            className="mb-6"
          >
            ← Volver a Devocionales
          </Button>

          {/* Devocional Completo */}
          <Card className="overflow-hidden">
            <div className="h-48 bg-gradient-to-r from-primary-500 to-primary-600 relative">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10 h-full flex items-center justify-center text-white text-center p-6">
                <div>
                  <div className="text-4xl mb-3">
                    {obtenerIconoCategoria(devocionalSeleccionado.category)}
                  </div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
                    {devocionalSeleccionado.title}
                  </h1>
                  <p className="text-xl opacity-90">
                    {devocionalSeleccionado.subtitle}
                  </p>
                </div>
              </div>
            </div>

            <CardContent className="p-8">
              {/* Meta información */}
              <div className="flex flex-wrap items-center justify-between mb-8 text-sm text-gray-600">
                <div className="flex items-center space-x-4 mb-2">
                  <span>👤 {devocionalSeleccionado.author}</span>
                  <span>📅 {formatearFecha(devocionalSeleccionado.date)}</span>
                  <span>⏱️ {devocionalSeleccionado.readTime} min lectura</span>
                </div>
                <div className="flex space-x-2">
                  <Badge variant="outline" className="capitalize">
                    {devocionalSeleccionado.category}
                  </Badge>
                  {devocionalSeleccionado.featured && (
                    <Badge variant="secondary">Destacado</Badge>
                  )}
                </div>
              </div>

              {/* Versículo Principal */}
              <div className="bg-primary-50 border-l-4 border-primary-500 p-6 mb-8 rounded-r-lg">
                <blockquote className="text-lg md:text-xl text-gray-800 italic mb-3 leading-relaxed">
                  "{devocionalSeleccionado.verse}"
                </blockquote>
                <cite className="text-primary-600 font-medium">
                  — {devocionalSeleccionado.reference}
                </cite>
              </div>

              {/* Contenido */}
              <div className="prose max-w-none mb-8">
                <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                  {devocionalSeleccionado.content}
                </div>
              </div>

              <Separator className="my-8" />

              {/* Preguntas de Reflexión */}
              {devocionalSeleccionado.reflection && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-primary-500 mb-4 flex items-center">
                    🤔 Preguntas para Reflexión
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <ol className="space-y-3 text-gray-700">
                      {devocionalSeleccionado.reflection.map((pregunta, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <span className="text-primary-500 font-bold">{index + 1}.</span>
                          <span>{pregunta}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {/* Oración */}
              {devocionalSeleccionado.prayer && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-primary-500 mb-4 flex items-center">
                    🙏 Oración
                  </h3>
                  <div className="bg-secondary-50 border border-secondary-200 rounded-lg p-6">
                    <p className="text-gray-700 italic leading-relaxed">
                      {devocionalSeleccionado.prayer}
                    </p>
                  </div>
                </div>
              )}

              <Separator className="my-8" />

              {/* Acciones */}
              <div className="flex flex-wrap gap-4">
                <Button 
                  onClick={() => compartirDevocional(devocionalSeleccionado)}
                  className="bg-green-500 hover:bg-green-600"
                >
                  📤 Compartir por WhatsApp
                </Button>
                <Button variant="outline">
                  💾 Guardar para más tarde
                </Button>
                <Button variant="outline">
                  🖨️ Imprimir
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <BookOpen className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Devocionales
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Alimento espiritual para tu crecimiento diario y fortalecimiento en la fe
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Fe</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="w-5 h-5" />
                <span>Crecimiento</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>Diario</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Devocionales Destacados */}
        {devocionalesFeatured.length > 0 && (
          <section className="mb-16">
            <div className="text-center mb-8">
              <Badge variant="secondary" className="mb-4">Destacados</Badge>
              <h2 className="text-3xl font-bold text-gray-900">
                Devocionales Recomendados
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {devocionalesFeatured.map((devocional) => (
                <Card key={devocional.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-2xl">{obtenerIconoCategoria(devocional.category)}</span>
                        </div>
                        <div>
                          <CardTitle className="text-primary-500 leading-tight">
                            {devocional.title}
                          </CardTitle>
                          <CardDescription>
                            {devocional.subtitle}
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="secondary">Destacado</Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="bg-primary-50 border-l-4 border-primary-500 p-4 rounded-r">
                      <blockquote className="text-sm italic text-gray-700 mb-2">
                        "{devocional.verse}"
                      </blockquote>
                      <cite className="text-primary-600 font-medium text-xs">
                        — {devocional.reference}
                      </cite>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {devocional.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>👤 {devocional.author}</span>
                      <span>📅 {formatearFecha(devocional.date)}</span>
                      <span>⏱️ {devocional.readTime} min</span>
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        onClick={() => abrirDevocional(devocional)}
                        className="flex-1"
                      >
                        Leer Completo
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => compartirDevocional(devocional)}
                      >
                        📤
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Todos los Devocionales */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Todos los Devocionales
            </h2>
            <p className="text-gray-600">
              Explora nuestra colección completa de reflexiones bíblicas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {devocionalesRecientes.map((devocional) => (
              <Card key={devocional.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-lg">{obtenerIconoCategoria(devocional.category)}</span>
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">
                      {devocional.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-primary-500 text-lg leading-tight">
                    {devocional.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {devocional.reference}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {devocional.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>👤 {devocional.author}</span>
                    <span>⏱️ {devocional.readTime} min</span>
                  </div>

                  <Button 
                    onClick={() => abrirDevocional(devocional)}
                    size="sm"
                    className="w-full"
                  >
                    Leer Devocional
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-4xl mb-4">💌</div>
              <h3 className="text-2xl font-bold text-primary-500 mb-4">
                Recibe Devocionales por WhatsApp
              </h3>
              <p className="text-gray-600 mb-6">
                Únete a nuestro grupo de WhatsApp y recibe un devocional 
                inspirador cada mañana para empezar tu día con Dios.
              </p>
              <Button 
                size="lg" 
                className="bg-green-500 hover:bg-green-600"
                onClick={() => {
                  const mensaje = "Hola, me gustaría unirme al grupo de devocionales diarios"
                  window.open(`https://wa.me/51999123456?text=${encodeURIComponent(mensaje)}`, '_blank')
                }}
              >
                📱 Unirme al Grupo
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}