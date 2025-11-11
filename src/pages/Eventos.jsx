import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Calendar, Users, Star, Clock } from 'lucide-react'
import eventosData from '@/data/eventos.json'

export default function Eventos() {
  const [eventos, setEventos] = useState([])
  const [filtroCategoria, setFiltroCategoria] = useState('todos')
  const [eventosFiltrados, setEventosFiltrados] = useState([])

  useEffect(() => {
    setEventos(eventosData)
    setEventosFiltrados(eventosData)
  }, [])

  useEffect(() => {
    if (filtroCategoria === 'todos') {
      setEventosFiltrados(eventos)
    } else {
      setEventosFiltrados(eventos.filter(evento => evento.category === filtroCategoria))
    }
  }, [filtroCategoria, eventos])

  const formatearFecha = (fecha) => {
    const date = new Date(fecha)
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatearHora = (hora) => {
    return hora ? hora.substring(0, 5) : ''
  }

  const obtenerIconoCategoria = (categoria) => {
    const iconos = {
      servicio: '🙏',
      estudio: '📖',
      adoracion: '🎵',
      conferencia: '🎤',
      retiro: '🏕️',
      especial: '⭐',
      niños: '👶',
      discipulado: '📚'
    }
    return iconos[categoria] || '📅'
  }

  const esEventoProximo = (fecha) => {
    const hoy = new Date()
    const fechaEvento = new Date(fecha)
    return fechaEvento >= hoy
  }

  const categorias = [
    { value: 'todos', label: 'Todos los Eventos', count: eventos.length },
    { value: 'servicio', label: 'Servicios', count: eventos.filter(e => e.category === 'servicio').length },
    { value: 'estudio', label: 'Estudios', count: eventos.filter(e => e.category === 'estudio').length },
    { value: 'adoracion', label: 'Adoración', count: eventos.filter(e => e.category === 'adoracion').length },
    { value: 'conferencia', label: 'Conferencias', count: eventos.filter(e => e.category === 'conferencia').length },
    { value: 'retiro', label: 'Retiros', count: eventos.filter(e => e.category === 'retiro').length },
    { value: 'especial', label: 'Especiales', count: eventos.filter(e => e.category === 'especial').length }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <Calendar className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Eventos
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Únete a nuestras actividades y crece en comunidad cristiana
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Comunidad</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="w-5 h-5" />
                <span>Crecimiento</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>Programados</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Filtros */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Filtrar Eventos</h2>
          <div className="flex flex-wrap gap-3">
            {categorias.map((categoria) => (
              <Button
                key={categoria.value}
                variant={filtroCategoria === categoria.value ? "default" : "outline"}
                onClick={() => setFiltroCategoria(categoria.value)}
                className="flex items-center space-x-2"
              >
                <span>{categoria.label}</span>
                <Badge variant="secondary" className="ml-2">
                  {categoria.count}
                </Badge>
              </Button>
            ))}
          </div>
        </section>

        {/* Lista de Eventos */}
        <section>
          <div className="grid lg:grid-cols-2 gap-8">
            {eventosFiltrados.map((evento) => (
              <Card key={evento.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-2xl">{obtenerIconoCategoria(evento.category)}</span>
                      </div>
                      <div>
                        <CardTitle className="text-primary-500 leading-tight">
                          {evento.title}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {evento.location}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      {esEventoProximo(evento.date) && (
                        <Badge variant="destructive" className="text-xs">
                          Próximo
                        </Badge>
                      )}
                      <Badge variant="outline" className="text-xs capitalize">
                        {evento.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {evento.description}
                  </p>

                  <Separator />

                  {/* Información del Evento */}
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">📅</span>
                        <span className="font-medium">{formatearFecha(evento.date)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">⏰</span>
                        <span>{formatearHora(evento.time)}</span>
                        {evento.endTime && (
                          <span className="text-gray-500">- {formatearHora(evento.endTime)}</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-500">📍</span>
                        <span>{evento.location}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {evento.capacity && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-500">👥</span>
                          <span>
                            {evento.registered || 0}/{evento.capacity} personas
                          </span>
                        </div>
                      )}
                      {evento.cost && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-500">💰</span>
                          <span className="font-medium text-primary-500">
                            S/ {evento.cost}
                          </span>
                        </div>
                      )}
                      {evento.isRecurring && (
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-500">🔄</span>
                          <span className="text-xs text-gray-500">Evento recurrente</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tags */}
                  {evento.tags && evento.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {evento.tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Incluye */}
                  {evento.includes && evento.includes.length > 0 && (
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-2">Incluye:</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {evento.includes.map((item, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <span className="text-green-500">✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Separator />

                  {/* Acciones */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    {evento.registrationRequired ? (
                      <Button 
                        className="flex-1"
                        disabled={evento.registered >= evento.capacity}
                      >
                        {evento.registered >= evento.capacity ? 'Completo' : 'Registrarme'}
                      </Button>
                    ) : (
                      <Button variant="outline" className="flex-1">
                        Más Información
                      </Button>
                    )}
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="sm:w-auto"
                      onClick={() => {
                        const mensaje = `Hola, me interesa el evento "${evento.title}" del ${formatearFecha(evento.date)}`
                        window.open(`https://wa.me/51999123456?text=${encodeURIComponent(mensaje)}`, '_blank')
                      }}
                    >
                      💬 WhatsApp
                    </Button>
                  </div>

                  {/* Contacto del Evento */}
                  {evento.contact && (
                    <div className="bg-gray-50 rounded-lg p-3 text-xs">
                      <span className="font-medium text-gray-700">Contacto: </span>
                      <span className="text-gray-600">{evento.contact.name}</span>
                      {evento.contact.phone && (
                        <span className="text-gray-600"> • {evento.contact.phone}</span>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {eventosFiltrados.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No hay eventos en esta categoría
              </h3>
              <p className="text-gray-500">
                Selecciona una categoría diferente o revisa más tarde
              </p>
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-primary-500 mb-4">
                ¿Tienes una Idea para un Evento?
              </h3>
              <p className="text-gray-600 mb-6">
                Nos encanta escuchar nuevas propuestas. Comparte tu idea con nosotros 
                y trabajemos juntos para hacer algo increíble.
              </p>
              <Button 
                size="lg" 
                onClick={() => {
                  const mensaje = "Hola, tengo una idea para un evento en la iglesia"
                  window.open(`https://wa.me/51999123456?text=${encodeURIComponent(mensaje)}`, '_blank')
                }}
              >
                Proponer Evento
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}