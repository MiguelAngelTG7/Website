import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpen, Download, Video, Music, FileText, Heart, Users, Zap } from 'lucide-react'
import siteConfig from '@/data/config'

const Recursos = () => {
  const abrirWhatsApp = () => {
    const numero = siteConfig.contact.whatsapp.replace(/\D/g, '')
    const mensaje = `Hola, me interesa obtener más información sobre los recursos disponibles en la iglesia. ¿Podrían ayudarme? 
    
Saludos desde la página web de ${siteConfig.church.name}.`
    
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  const recursos = [
    {
      categoria: "Estudios Bíblicos",
      icono: <BookOpen className="w-6 h-6" />,
      items: [
        {
          titulo: "Estudios para Grupos Pequeños",
          descripcion: "Material de estudio semanal para células y grupos de crecimiento espiritual",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Escuela Dominical - Adultos",
          descripcion: "Currículo anual para clases de adultos con guías de maestros y alumnos",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Estudios para Jóvenes",
          descripcion: "Material especialmente diseñado para el ministerio juvenil",
          tipo: "PDF",
          disponible: true
        }
      ]
    },
    {
      categoria: "Recursos Multimedia",
      icono: <Video className="w-6 h-6" />,
      items: [
        {
          titulo: "Sermones en Audio",
          descripcion: "Biblioteca completa de predicaciones y enseñanzas",
          tipo: "Audio",
          disponible: true
        },
        {
          titulo: "Testimonios en Video",
          descripcion: "Historias de transformación y fe de nuestra congregación",
          tipo: "Video",
          disponible: true
        },
        {
          titulo: "Conferencias Especiales",
          descripcion: "Grabaciones de eventos y conferencias ministeriales",
          tipo: "Video",
          disponible: true
        }
      ]
    },
    {
      categoria: "Música y Adoración",
      icono: <Music className="w-6 h-6" />,
      items: [
        {
          titulo: "Himnario Digital",
          descripcion: "Colección completa de himnos y canciones de adoración",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Partituras para Piano",
          descripcion: "Arreglos musicales para acompañamiento en el culto",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Pistas de Acompañamiento",
          descripcion: "Audio instrumental para ensayos y presentaciones",
          tipo: "Audio",
          disponible: false
        }
      ]
    },
    {
      categoria: "Formación Ministerial",
      icono: <Users className="w-6 h-6" />,
      items: [
        {
          titulo: "Manual de Liderazgo",
          descripcion: "Guía completa para el desarrollo de líderes cristianos",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Curso de Consejería Bíblica",
          descripcion: "Material para formación en consejería pastoral",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Evangelismo Personal",
          descripcion: "Herramientas prácticas para compartir el evangelio",
          tipo: "PDF",
          disponible: true
        }
      ]
    },
    {
      categoria: "Recursos Familiares",
      icono: <Heart className="w-6 h-6" />,
      items: [
        {
          titulo: "Devocionales Familiares",
          descripcion: "Material para la adoración y estudio en el hogar",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Actividades para Niños",
          descripcion: "Juegos, manualidades y enseñanzas para los más pequeños",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Guía de Matrimonios",
          descripcion: "Estudios y consejos para fortalecer la relación conyugal",
          tipo: "PDF",
          disponible: false
        }
      ]
    },
    {
      categoria: "Documentos Oficiales",
      icono: <FileText className="w-6 h-6" />,
      items: [
        {
          titulo: "Declaración de Fe",
          descripcion: "Fundamentos doctrinales de la Iglesia Alianza",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Manual de Membresía",
          descripcion: "Información sobre requisitos y beneficios de ser miembro",
          tipo: "PDF",
          disponible: true
        },
        {
          titulo: "Reglamento Interno",
          descripcion: "Normas y procedimientos de la congregación",
          tipo: "PDF",
          disponible: true
        }
      ]
    }
  ]

  const getTipoColor = (tipo) => {
    switch (tipo) {
      case 'PDF': return 'bg-red-100 text-red-700'
      case 'Audio': return 'bg-blue-100 text-blue-700'
      case 'Video': return 'bg-purple-100 text-purple-700'
      default: return 'bg-gray-100 text-gray-700'
    }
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
              Recursos y Materiales
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Accede a una amplia colección de recursos bíblicos, materiales de estudio y herramientas para el crecimiento espiritual
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Download className="w-5 h-5" />
                <span>Descargas</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Music className="w-5 h-5" />
                <span>Multimedia</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Crecimiento</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Recursos Grid */}
        <div className="space-y-12">
          {recursos.map((categoria, index) => (
            <div key={index} className="space-y-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-primary-100 text-primary-600 rounded-lg">
                  {categoria.icono}
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{categoria.categoria}</h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoria.items.map((item, itemIndex) => (
                  <Card key={itemIndex} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg text-gray-900">{item.titulo}</CardTitle>
                        <Badge 
                          variant="secondary" 
                          className={`${getTipoColor(item.tipo)} text-xs`}
                        >
                          {item.tipo}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">{item.descripcion}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-medium ${
                          item.disponible ? 'text-green-600' : 'text-amber-600'
                        }`}>
                          {item.disponible ? '✅ Disponible' : '⏳ Próximamente'}
                        </span>
                        
                        {item.disponible ? (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={abrirWhatsApp}
                            className="flex items-center gap-2"
                          >
                            <Download className="w-4 h-4" />
                            Solicitar
                          </Button>
                        ) : (
                          <Button size="sm" variant="ghost" disabled>
                            No disponible
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">
                ¿Necesitas algún recurso específico?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-6">
                Si no encuentras lo que buscas o necesitas recursos adicionales, 
                no dudes en contactarnos. Estamos aquí para apoyar tu crecimiento espiritual.
              </p>
              <Button 
                size="lg" 
                onClick={abrirWhatsApp}
                className="bg-secondary-500 hover:bg-secondary-600"
              >
                <Users className="w-5 h-5 mr-2" />
                Contactar por WhatsApp
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Información adicional */}
        <div className="mt-12 bg-primary-50 rounded-xl p-8">
          <div className="text-center">
            <h3 className="text-xl font-bold text-primary-900 mb-4">
              Política de Recursos
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-primary-700">
              <div>
                <p className="font-medium mb-2">📚 Uso Personal y Ministerial</p>
                <p>Los recursos están disponibles para uso personal, familiar y ministerial dentro de nuestra red de iglesias.</p>
              </div>
              <div>
                <p className="font-medium mb-2">🔄 Actualizaciones Regulares</p>
                <p>Nuestro catálogo se actualiza constantemente con nuevos materiales y estudios bíblicos.</p>
              </div>
              <div>
                <p className="font-medium mb-2">💝 Donaciones de Recursos</p>
                <p>Si tienes materiales que quieras compartir con la comunidad, contáctanos.</p>
              </div>
              <div>
                <p className="font-medium mb-2">🤝 Colaboración</p>
                <p>Trabajamos con otras iglesias Alianza para ampliar nuestra biblioteca de recursos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recursos