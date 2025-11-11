import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Heart, 
  Star,
  ChevronRight,
  Calendar,
  Filter,
  Search,
  X
} from 'lucide-react'

const Ministerios = () => {
  const [ministerios, setMinisterios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filtroActivo, setFiltroActivo] = useState('todos')
  const [busqueda, setBusqueda] = useState('')
  const [ministerioSeleccionado, setMinisterioSeleccionado] = useState(null)

  // Cargar datos de ministerios
  useEffect(() => {
    const cargarMinisterios = async () => {
      try {
        const response = await import('@/data/ministerios.json')
        setMinisterios(response.default || response)
        setLoading(false)
      } catch (error) {
        console.error('Error cargando ministerios:', error)
        setError('No se pudieron cargar los ministerios')
        setLoading(false)
      }
    }
    
    cargarMinisterios()
  }, [])

  // Obtener categorías únicas
  const categorias = ['todos', ...new Set(ministerios.map(m => m.category).filter(Boolean))]

  // Filtrar ministerios
  const ministeriosFiltrados = ministerios.filter(ministerio => {
    // Validar que el ministerio tenga las propiedades básicas
    if (!ministerio || !ministerio.name || !ministerio.description) return false
    
    const cumpleFiltro = filtroActivo === 'todos' || ministerio.category === filtroActivo
    const cumpleBusqueda = (ministerio.name?.toLowerCase() || '').includes(busqueda.toLowerCase()) ||
                          (ministerio.description?.toLowerCase() || '').includes(busqueda.toLowerCase())
    return cumpleFiltro && cumpleBusqueda
  })

  const contactarLider = (ministerio) => {
    if (ministerio.contact?.phone) {
      const mensaje = `Hola ${ministerio.leader}, estoy interesado(a) en conocer más sobre el ministerio ${ministerio.name}. ¿Podrías darme más información?`
      const numeroLimpio = ministerio.contact.phone.replace(/[^0-9]/g, '')
      const url = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`
      window.open(url, '_blank')
    }
  }

  const contactarMinisterio = (ministerio) => {
    if (ministerio.contact?.phone) {
      const mensaje = `Hola, estoy interesado(a) en participar en ${ministerio.name}. ¿Podrías darme más información?`
      const numeroLimpio = ministerio.contact.phone.replace(/[^0-9]/g, '')
      const url = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`
      window.open(url, '_blank')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
            <p className="text-gray-600">{error}</p>
          </div>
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
                <Users className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nuestros Ministerios
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Descubre los diferentes ministerios donde puedes servir y crecer espiritualmente
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Servicio</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Users className="w-5 h-5" />
                <span>Comunidad</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Star className="w-5 h-5" />
                <span>Crecimiento</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros y búsqueda */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Buscador */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar ministerios..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              {busqueda && (
                <button
                  onClick={() => setBusqueda('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filtros por categoría */}
            <div className="flex flex-wrap gap-2">
              {categorias.map(categoria => (
                <button
                  key={categoria}
                  onClick={() => setFiltroActivo(categoria)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    filtroActivo === categoria
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {categoria === 'todos' ? 'Todos' : categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Contador de resultados */}
          <div className="mt-4 text-sm text-gray-600">
            Mostrando {ministeriosFiltrados.length} de {ministerios.length} ministerios
          </div>
        </div>
      </section>

      {/* Grid de Ministerios */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {ministeriosFiltrados.length === 0 ? (
            <div className="text-center py-16">
              <Filter className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No se encontraron ministerios</h3>
              <p className="text-gray-500">Intenta cambiar los filtros o buscar con otros términos</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ministeriosFiltrados.map((ministerio) => (
                <Card key={ministerio.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl text-primary-700 group-hover:text-primary-800 transition-colors">
                          {ministerio.name}
                        </CardTitle>
                        <CardDescription className="mt-2">
                          {ministerio.description}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="ml-2">
                        {ministerio.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Líder */}
                    {ministerio.leader && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-primary-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{ministerio.leader}</p>
                          <p className="text-sm text-gray-600">Líder del Ministerio</p>
                        </div>
                      </div>
                    )}

                    {/* Horario */}
                    {ministerio.schedule && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{ministerio.schedule.meetings}</span>
                      </div>
                    )}

                    {/* Ubicación */}
                    {ministerio.location && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{ministerio.location}</span>
                      </div>
                    )}

                    {/* Edad objetivo */}
                    {ministerio.targetAge && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{ministerio.targetAge}</span>
                      </div>
                    )}

                    {/* Características */}
                    {ministerio.activities && ministerio.activities.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Actividades:</h4>
                        <div className="flex flex-wrap gap-2">
                          {ministerio.activities.map((actividad, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {actividad}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Botones de acción */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button 
                        onClick={() => setMinisterioSeleccionado(ministerio)}
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                      >
                        Ver más
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                      {ministerio.contact?.phone && (
                        <Button 
                          onClick={() => contactarMinisterio(ministerio)}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Contactar
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal de detalles del ministerio */}
      {ministerioSeleccionado && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-primary-700">
                {ministerioSeleccionado.nombre}
              </h2>
              <button
                onClick={() => setMinisterioSeleccionado(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Descripción extendida */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Acerca del ministerio</h3>
                <p className="text-gray-600 leading-relaxed">
                  {ministerioSeleccionado.descripcion}
                </p>
              </div>

              {/* Información del líder */}
              {ministerioSeleccionado.lider && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Líder del ministerio</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {ministerioSeleccionado.lider.nombre}
                      </p>
                      <p className="text-gray-600">
                        {ministerioSeleccionado.lider.cargo}
                      </p>
                      {ministerioSeleccionado.lider.whatsapp && (
                        <Button
                          onClick={() => contactarLider(ministerioSeleccionado.lider)}
                          size="sm"
                          className="bg-green-600 hover:bg-green-700 mt-2"
                        >
                          <Phone className="w-4 h-4 mr-1" />
                          Contactar líder
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Detalles adicionales */}
              <div className="grid md:grid-cols-2 gap-4">
                {ministerioSeleccionado.horario && (
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Clock className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900">Horario</p>
                      <p className="text-sm text-gray-600">{ministerioSeleccionado.horario}</p>
                    </div>
                  </div>
                )}

                {ministerioSeleccionado.ubicacion && (
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <MapPin className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="font-medium text-gray-900">Ubicación</p>
                      <p className="text-sm text-gray-600">{ministerioSeleccionado.ubicacion}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Características completas */}
              {ministerioSeleccionado.caracteristicas && ministerioSeleccionado.caracteristicas.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">¿Qué ofrecemos?</h3>
                  <div className="grid gap-2">
                    {ministerioSeleccionado.caracteristicas.map((caracteristica, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-gray-600">{caracteristica}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Llamada a la acción */}
              <div className="bg-primary-50 rounded-lg p-4 text-center">
                <h3 className="font-semibold text-primary-800 mb-2">
                  ¿Te interesa participar?
                </h3>
                <p className="text-primary-700 mb-4">
                  Contáctanos para obtener más información y ser parte de este ministerio
                </p>
                {ministerioSeleccionado.lider?.whatsapp && (
                  <Button
                    onClick={() => contactarMinisterio(ministerioSeleccionado)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Contactar por WhatsApp
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Ministerios