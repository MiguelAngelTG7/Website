import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  CreditCard, 
  Heart, 
  Gift, 
  Users,
  CheckCircle,
  Copy,
  ExternalLink,
  DollarSign,
  PiggyBank,
  Church,
  ArrowRight,
  Shield,
  Clock,
  Phone,
  Info
} from 'lucide-react'
import siteConfig from '@/data/config'

const Aportes = () => {
  const [copiedAccount, setCopiedAccount] = useState(null)
  const [montoSeleccionado, setMontoSeleccionado] = useState('')
  const [tipoOfrendaSeleccionada, setTipoOfrendaSeleccionada] = useState('')

  // Datos de cuentas bancarias (estos deberían estar en config.js o archivo separado)
  const cuentasBancarias = [
    {
      banco: siteConfig.donations.bank.name,
      tipoCuenta: 'Cuenta Corriente Soles',
      numeroCuenta: siteConfig.donations.bank.accountNumber,
      cci: siteConfig.donations.bank.cci,
      titular: siteConfig.donations.bank.accountHolder
    },
    {
      banco: 'Interbank',
      tipoCuenta: 'Cuenta de Ahorros Soles',
      numeroCuenta: '898-3012345678',
      cci: '00389801234567800123',
      titular: siteConfig.donations.bank.accountHolder
    },
    {
      banco: 'Yape/Plin',
      tipoCuenta: 'Billetera Digital',
      numeroCuenta: siteConfig.donations.yape,
      titular: siteConfig.church.pastor,
      logo: '📱'
    }
  ]

  // Tipos de ofrenda
  const tiposOfrenda = [
    {
      id: 'diezmo',
      nombre: 'Diezmo',
      descripcion: 'El 10% de nuestros ingresos como obediencia a Dios',
      icon: PiggyBank,
      color: 'bg-blue-500',
      versiculo: 'Malaquías 3:10'
    },
    {
      id: 'ofrenda',
      nombre: 'Ofrenda Voluntaria',
      descripcion: 'Contribución libre y voluntaria para la obra de Dios',
      icon: Heart,
      color: 'bg-red-500',
      versiculo: '2 Corintios 9:7'
    },
    {
      id: 'construccion',
      nombre: 'Fondo de Construcción',
      descripcion: 'Para el desarrollo y mejoras del templo',
      icon: Church,
      color: 'bg-green-500',
      versiculo: '1 Crónicas 29:9'
    },
    {
      id: 'mision',
      nombre: 'Misiones',
      descripcion: 'Apoyo a la obra misionera nacional e internacional',
      icon: Users,
      color: 'bg-purple-500',
      versiculo: 'Mateo 28:19'
    },
    {
      id: 'especial',
      nombre: 'Ofrenda Especial',
      descripcion: 'Para necesidades específicas de la iglesia',
      icon: Gift,
      color: 'bg-yellow-500',
      versiculo: 'Filipenses 4:19'
    }
  ]

  // Montos sugeridos
  const montosSugeridos = [20, 50, 100, 200, 500, 1000]

  const copiarCuenta = (cuenta, tipo) => {
    const texto = tipo === 'numero' ? cuenta.numeroCuenta : cuenta.cci
    navigator.clipboard.writeText(texto)
    setCopiedAccount(`${cuenta.banco}-${tipo}`)
    setTimeout(() => setCopiedAccount(null), 3000)
  }

  const notificarDonacion = () => {
    if (!tipoOfrendaSeleccionada || !montoSeleccionado) {
      alert('Por favor selecciona el tipo de ofrenda y monto antes de continuar')
      return
    }

    const mensaje = `Hola, acabo de realizar una donación:
    
📝 *Detalles de la donación:*
- Tipo: ${tiposOfrenda.find(t => t.id === tipoOfrendaSeleccionada)?.nombre}
- Monto: S/ ${montoSeleccionado}
- Fecha: ${new Date().toLocaleDateString('es-PE')}

Por favor confirmen la recepción. 

¡Dios les bendiga! 🙏`

    const numeroWhatsApp = siteConfig.contact.whatsapp
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  const consultarDudas = () => {
    const mensaje = `Hola, tengo algunas dudas sobre los aportes y diezmos en la iglesia. ¿Podrían ayudarme con información? 

Gracias 🙏`
    
    const numeroWhatsApp = siteConfig.contact.whatsapp
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`
    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <section className="py-20 bg-primary-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 p-4 rounded-2xl">
                <Heart className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Aportes & Diezmos
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              "Dad, y se os dará; medida buena, apretada, remecida y rebosando..." - Lucas 6:38
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Shield className="w-5 h-5" />
                <span>Seguro</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5" />
                <span>Transparente</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Clock className="w-5 h-5" />
                <span>Inmediato</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Tipos de Ofrenda */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tipos de Contribución
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cada contribución es una semilla de bendición. Elige la que más resuene con tu corazón.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiposOfrenda.map((tipo) => {
              const IconComponent = tipo.icon
              const isSelected = tipoOfrendaSeleccionada === tipo.id
              
              return (
                <Card 
                  key={tipo.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
                  }`}
                  onClick={() => setTipoOfrendaSeleccionada(tipo.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl text-white ${tipo.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{tipo.nombre}</CardTitle>
                        <Badge variant="outline" className="mt-1">
                          {tipo.versiculo}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{tipo.descripcion}</p>
                    {isSelected && (
                      <div className="mt-3 p-2 bg-primary-100 rounded-lg">
                        <p className="text-sm text-primary-700 font-medium">
                          ✓ Seleccionado
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Selección de Monto */}
        {tipoOfrendaSeleccionada && (
          <section className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Selecciona el Monto
              </h3>
              <p className="text-gray-600">
                Puedes elegir un monto sugerido o ingresar tu propia cantidad
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Montos sugeridos */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                {montosSugeridos.map((monto) => (
                  <button
                    key={monto}
                    onClick={() => setMontoSeleccionado(monto.toString())}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      montoSeleccionado === monto.toString()
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <DollarSign className="w-5 h-5 mx-auto mb-1" />
                    <span className="font-semibold">S/ {monto}</span>
                  </button>
                ))}
              </div>

              {/* Monto personalizado */}
              <div className="flex justify-center">
                <div className="relative max-w-sm w-full">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    S/
                  </span>
                  <input
                    type="number"
                    placeholder="Monto personalizado"
                    value={montoSeleccionado}
                    onChange={(e) => setMontoSeleccionado(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    min="1"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Cuentas Bancarias */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Cuentas para Transferencias
            </h3>
            <p className="text-gray-600">
              Puedes realizar tu donación a través de cualquiera de estas cuentas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cuentasBancarias.map((cuenta, index) => (
              <Card key={index} className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 pb-4">
                  <div className="flex items-center gap-3">
                    {cuenta.logo ? (
                      <div className="text-3xl">{cuenta.logo}</div>
                    ) : (
                      <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-primary-600" />
                      </div>
                    )}
                    <div>
                      <CardTitle className="text-lg text-gray-900">
                        {cuenta.banco}
                      </CardTitle>
                      <CardDescription>{cuenta.tipoCuenta}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-4 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Titular:</label>
                    <p className="text-gray-900 font-medium">{cuenta.titular}</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700">Número de Cuenta:</label>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="bg-gray-100 px-2 py-1 rounded text-sm flex-1">
                        {cuenta.numeroCuenta}
                      </code>
                      <button
                        onClick={() => copiarCuenta(cuenta, 'numero')}
                        className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
                        title="Copiar número"
                      >
                        {copiedAccount === `${cuenta.banco}-numero` ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {cuenta.cci && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">CCI:</label>
                      <div className="flex items-center gap-2 mt-1">
                        <code className="bg-gray-100 px-2 py-1 rounded text-sm flex-1">
                          {cuenta.cci}
                        </code>
                        <button
                          onClick={() => copiarCuenta(cuenta, 'cci')}
                          className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
                          title="Copiar CCI"
                        >
                          {copiedAccount === `${cuenta.banco}-cci` ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Instrucciones y Botones de Acción */}
        <section className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary-800 mb-4">
                  ¿Cómo realizar tu donación?
                </h3>
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-800">Selecciona</h4>
                      <p className="text-sm text-primary-700">
                        Elige el tipo de ofrenda y monto deseado
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-800">Transfiere</h4>
                      <p className="text-sm text-primary-700">
                        Realiza la transferencia usando los datos de cuenta
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-800">Notifica</h4>
                      <p className="text-sm text-primary-700">
                        Envíanos el comprobante por WhatsApp
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={notificarDonacion}
                  disabled={!tipoOfrendaSeleccionada || !montoSeleccionado}
                  className="bg-green-600 hover:bg-green-700 flex items-center gap-2"
                  size="lg"
                >
                  <Phone className="w-5 h-5" />
                  Notificar Donación
                  <ArrowRight className="w-4 h-4" />
                </Button>
                
                <Button
                  onClick={consultarDudas}
                  variant="outline"
                  className="border-primary-300 text-primary-700 hover:bg-primary-50"
                  size="lg"
                >
                  <Info className="w-5 h-5 mr-2" />
                  Consultar Dudas
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Versículo de Motivación */}
          <div className="text-center mt-12 p-8 bg-white rounded-xl shadow-lg">
            <div className="text-4xl mb-4">💝</div>
            <blockquote className="text-xl text-gray-700 font-medium italic mb-4">
              "Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, 
              porque Dios ama al dador alegre."
            </blockquote>
            <cite className="text-primary-600 font-semibold">- 2 Corintios 9:7</cite>
          </div>

          {/* Nota de transparencia */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-primary-600 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Compromiso de Transparencia</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Todos los aportes son administrados con total transparencia y se destinan 
                  exclusivamente a la obra del Señor: mantenimiento del templo, programas ministeriales, 
                  apoyo social y misiones. Pueden solicitar informes de rendición de cuentas en cualquier momento.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Aportes