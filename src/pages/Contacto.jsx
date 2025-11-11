import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Phone, Mail, MessageCircle, Heart } from 'lucide-react'
import siteConfig from '@/data/config'

export default function Contacto() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <MessageCircle className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Contáctanos
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Estamos aquí para ti - conéctate con nuestra familia de fe
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Phone className="w-5 h-5" />
                <span>Llamada</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Heart className="w-5 h-5" />
                <span>Apoyo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulario de Contacto */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Envíanos un Mensaje
            </h2>
            
            <Card>
              <CardHeader>
                <CardTitle>Formulario de Contacto</CardTitle>
                <CardDescription>
                  Nos pondremos en contacto contigo pronto
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre</Label>
                    <Input id="nombre" placeholder="Tu nombre" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apellido">Apellido</Label>
                    <Input id="apellido" placeholder="Tu apellido" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input id="email" type="email" placeholder="tu@email.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono (opcional)</Label>
                  <Input id="telefono" placeholder={siteConfig.contact.phone} />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="asunto">Asunto</Label>
                  <Input id="asunto" placeholder="¿En qué podemos ayudarte?" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="mensaje">Mensaje</Label>
                  <Textarea 
                    id="mensaje" 
                    placeholder="Escribe tu mensaje aquí..."
                    className="min-h-32"
                  />
                </div>
                
                <Button className="w-full">
                  Enviar Mensaje
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Información de Contacto */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Información de Contacto
              </h2>
              
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-500 text-xl">📍</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary-500 mb-1">
                          Dirección
                        </h3>
                        <p className="text-gray-600">
                          {siteConfig.contact.address.street}<br />
                          {siteConfig.contact.address.district}, {siteConfig.contact.address.city}, {siteConfig.contact.address.country}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-500 text-xl">📞</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary-500 mb-1">
                          Teléfono
                        </h3>
                        <p className="text-gray-600">
                          {siteConfig.contact.phone}
                        </p>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="mt-2"
                          onClick={() => window.location.href = `tel:${siteConfig.contact.phone}`}
                        >
                          Llamar Ahora
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-500 text-xl">💬</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary-500 mb-1">
                          WhatsApp
                        </h3>
                        <p className="text-gray-600 mb-2">
                          Chatea con nosotros directamente
                        </p>
                        <Button size="sm" className="bg-green-500 hover:bg-green-600">
                          Abrir WhatsApp
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-500 text-xl">✉️</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-primary-500 mb-1">
                          Email
                        </h3>
                        <p className="text-gray-600">
                          {siteConfig.contact.email}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Horarios de Atención */}
            <Card>
              <CardHeader>
                <CardTitle className="text-primary-500">Horarios de Atención</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium">Domingo:</span>
                    <span className="text-gray-600">8:00 AM - 12:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Miércoles:</span>
                    <span className="text-gray-600">6:00 PM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Oficina:</span>
                    <span className="text-gray-600">Lun-Vie 9:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}