import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Send, 
  Heart, 
  Users,
  Clock,
  Shield,
  CheckCircle,
  Phone,
  MessageCircle,
  HandHeart,
  Globe,
  User,
  Mail,
  FileText,
  Star,
  Lock,
  AlertCircle,
  BookOpen
} from 'lucide-react'
import siteConfig from '@/data/config'

const Peticiones = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipoPeticion: '',
    descripcion: '',
    esUrgente: false,
    esConfidencial: false,
    aceptaTerminos: false
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  // Tipos de peticiones de oración
  const tiposPeticion = [
    {
      id: 'salud',
      nombre: 'Salud',
      descripcion: 'Sanidad física, mental o emocional',
      icon: Heart,
      color: 'bg-red-500'
    },
    {
      id: 'familia',
      nombre: 'Familia',
      descripcion: 'Restauración familiar, matrimonio, hijos',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 'trabajo',
      nombre: 'Trabajo/Finanzas',
      descripcion: 'Empleo, estabilidad económica, provisión',
      icon: Star,
      color: 'bg-green-500'
    },
    {
      id: 'espiritual',
      nombre: 'Crecimiento Espiritual',
      descripcion: 'Salvación, bautismo, crecimiento en fe',
      icon: BookOpen,
      color: 'bg-purple-500'
    },
    {
      id: 'ministerio',
      nombre: 'Ministerio',
      descripcion: 'Dirección divina, llamado ministerial',
      icon: Globe,
      color: 'bg-orange-500'
    },
    {
      id: 'otro',
      nombre: 'Otro',
      descripcion: 'Otras necesidades específicas',
      icon: MessageCircle,
      color: 'bg-gray-500'
    }
  ]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const enviarPeticion = async () => {
    if (!formData.nombre || !formData.descripcion || !formData.tipoPeticion || !formData.aceptaTerminos) {
      alert('Por favor completa todos los campos obligatorios y acepta los términos')
      return
    }

    setIsSubmitting(true)

    try {
      // Preparar mensaje para WhatsApp
      const tipoSeleccionado = tiposPeticion.find(t => t.id === formData.tipoPeticion)
      const urgenciaTexto = formData.esUrgente ? '🚨 URGENTE' : ''
      const confidencialTexto = formData.esConfidencial ? '🔒 CONFIDENCIAL' : ''
      
      const mensaje = `🙏 *PETICIÓN DE ORACIÓN* ${urgenciaTexto} ${confidencialTexto}

📝 *Información del solicitante:*
• Nombre: ${formData.nombre}
${formData.email ? `• Email: ${formData.email}` : ''}
${formData.telefono ? `• Teléfono: ${formData.telefono}` : ''}

🎯 *Tipo de petición:* ${tipoSeleccionado?.nombre}

📋 *Descripción:*
${formData.descripcion}

📅 *Fecha:* ${new Date().toLocaleDateString('es-PE')}
⏰ *Hora:* ${new Date().toLocaleTimeString('es-PE')}

${formData.esConfidencial ? '⚠️ Esta petición es CONFIDENCIAL - Solo para pastores/líderes' : ''}

*¡Gracias por permitirnos orar por esta necesidad!* 🙏✨`

      const numeroWhatsApp = siteConfig.contact.whatsapp
      const url = `https://wa.me/51${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`
      
      // Simular envío (en una app real, aquí se enviaría a un servidor)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Abrir WhatsApp
      window.open(url, '_blank')
      
      setShowSuccess(true)
      
      // Limpiar formulario
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        tipoPeticion: '',
        descripcion: '',
        esUrgente: false,
        esConfidencial: false,
        aceptaTerminos: false
      })

    } catch (error) {
      console.error('Error enviando petición:', error)
      alert('Hubo un error al enviar la petición. Por favor intenta nuevamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactarPastor = () => {
    const mensaje = `Hola Pastor, necesito hablar con usted sobre una situación personal que requiere oración y consejo pastoral. 

¿Podríamos conversar cuando sea posible?

Dios le bendiga 🙏`
    
    const numeroWhatsApp = siteConfig.contact.whatsapp
    const url = `https://wa.me/51${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <HandHeart className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Peticiones de Oración
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              "Por tanto, confesaos vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados." - Santiago 5:16
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Shield className="w-5 h-5" />
                <span>Confidencial</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>Respuesta Rápida</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Con Amor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Mensaje de éxito */}
        {showSuccess && (
          <div className="mb-8 mx-auto max-w-2xl">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 text-green-800">
                  <CheckCircle className="w-6 h-6" />
                  <div>
                    <h3 className="font-semibold">¡Petición enviada exitosamente!</h3>
                    <p className="text-sm text-green-700 mt-1">
                      Tu petición de oración ha sido recibida. Nuestro equipo pastoral comenzará a orar por esta necesidad.
                    </p>
                  </div>
                </div>
                <Button
                  onClick={() => setShowSuccess(false)}
                  variant="outline"
                  size="sm"
                  className="mt-4 border-green-300 text-green-700 hover:bg-green-100"
                >
                  Nueva petición
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formulario principal */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900 flex items-center gap-3">
                  <HandHeart className="w-7 h-7 text-purple-600" />
                  Enviar Petición de Oración
                </CardTitle>
                <CardDescription>
                  Comparte tu necesidad de oración con nuestro equipo pastoral. Toda información es tratada con confidencialidad.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Información personal */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Información Personal
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleInputChange}
                        placeholder="Tu nombre completo"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email (opcional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="tu@email.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono (opcional)
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="+51 999 999 999"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Tipo de petición */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Tipo de Petición *
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    {tiposPeticion.map((tipo) => {
                      const IconComponent = tipo.icon
                      const isSelected = formData.tipoPeticion === tipo.id
                      
                      return (
                        <button
                          key={tipo.id}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, tipoPeticion: tipo.id }))}
                          className={`p-4 text-left border-2 rounded-lg transition-all ${
                            isSelected 
                              ? 'border-purple-500 bg-purple-50' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg text-white ${tipo.color}`}>
                              <IconComponent className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{tipo.nombre}</p>
                              <p className="text-sm text-gray-600">{tipo.descripcion}</p>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Descripción de la petición */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Descripción de la petición *
                  </label>
                  <textarea
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleInputChange}
                    placeholder="Describe detalladamente tu petición de oración..."
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    required
                  />
                </div>

                {/* Opciones adicionales */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Opciones Adicionales</h3>
                  
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="esUrgente"
                        checked={formData.esUrgente}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                      />
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                        <span className="text-gray-700">Esta es una petición urgente</span>
                      </div>
                    </label>
                    
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="esConfidencial"
                        checked={formData.esConfidencial}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                      />
                      <div className="flex items-center gap-2">
                        <Lock className="w-5 h-5 text-purple-500" />
                        <span className="text-gray-700">Mantener esta petición confidencial (solo pastores)</span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Términos y condiciones */}
                <div className="border-t pt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="aceptaTerminos"
                      checked={formData.aceptaTerminos}
                      onChange={handleInputChange}
                      className="w-5 h-5 mt-1 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                      required
                    />
                    <div className="text-sm text-gray-600">
                      <p className="mb-2">
                        Acepto que esta petición sea enviada al equipo pastoral de la iglesia. *
                      </p>
                      <p className="text-xs text-gray-500">
                        Tu información será tratada con total confidencialidad y solo será compartida 
                        con el equipo pastoral para propósitos de oración y seguimiento pastoral.
                      </p>
                    </div>
                  </label>
                </div>

                {/* Botón de envío */}
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={enviarPeticion}
                    disabled={isSubmitting || !formData.aceptaTerminos}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 py-6 text-lg"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Enviando...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="w-5 h-5" />
                        Enviar Petición
                      </div>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar con información adicional */}
          <div className="space-y-6">
            {/* Contacto directo */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Phone className="w-5 h-5 text-green-600" />
                  Contacto Directo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm">
                  Si necesitas hablar directamente con un pastor o tu situación es muy urgente:
                </p>
                <Button
                  onClick={contactarPastor}
                  className="w-full bg-green-600 hover:bg-green-700"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Contactar Pastor
                </Button>
              </CardContent>
            </Card>

            {/* Versículo de esperanza */}
            <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🙏</div>
                <blockquote className="text-purple-800 font-medium mb-3 italic">
                  "No se inquieten por nada; más bien, en toda ocasión, con oración y ruego, 
                  presenten sus peticiones a Dios y denle gracias."
                </blockquote>
                <cite className="text-purple-600 text-sm font-semibold">
                  - Filipenses 4:6
                </cite>
              </CardContent>
            </Card>

            {/* Compromisos del ministerio */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Nuestro Compromiso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Confidencialidad</p>
                    <p className="text-gray-600 text-xs">Total privacidad en el manejo de tu información</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Respuesta Rápida</p>
                    <p className="text-gray-600 text-xs">Comenzamos a orar tan pronto recibimos tu petición</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-red-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Seguimiento</p>
                    <p className="text-gray-600 text-xs">Continuamos orando y ofrecemos apoyo pastoral</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Horarios de atención */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Horarios de Atención</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Lunes - Viernes:</span>
                  <span className="font-medium">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sábados:</span>
                  <span className="font-medium">9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Domingos:</span>
                  <span className="font-medium">Después del culto</span>
                </div>
                <div className="mt-3 p-2 bg-red-50 rounded border border-red-200">
                  <p className="text-red-700 text-xs">
                    <strong>Emergencias:</strong> Disponibles 24/7 vía WhatsApp
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Peticiones