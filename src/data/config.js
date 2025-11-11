// Configuración general del sitio web - IACYM Santa Anita
export const siteConfig = {
  // Información básica de la iglesia
  church: {
    name: "IACYM Santa Anita",
    fullName: "Iglesia Alianza Cristiana y Misionera de Santa Anita",
    tagline: "Bienvenido a Casa",
    description: "Una comunidad de fe, esperanza y amor en el corazón de Santa Anita",
    founded: "2020", // Año de fundación
    pastor: "Pastor Juan Pérez" // Cambiar por el nombre real
  },

  // Información de contacto
  contact: {
    address: {
      street: "Av. Ejemplo 123",
      district: "Santa Anita",
      city: "Lima",
      country: "Perú",
      full: "Av. Ejemplo 123, Santa Anita, Lima, Perú"
    },
    phone: "+51 999 123 456",
    email: "contacto@iacymsantaanita.org",
    whatsapp: "+51999123456", // Sin espacios ni símbolos para enlaces
    website: "https://iacymsantaanita.org"
  },

  // Redes sociales
  social: {
    facebook: "https://facebook.com/iacymsantaanita",
    youtube: "https://youtube.com/@iacymsantaanita",
    instagram: "https://instagram.com/iacymsantaanita",
    whatsapp: "https://wa.me/51999123456"
  },

  // Horarios de servicios
  schedules: {
    sunday: {
      time: "9:00 AM",
      service: "Servicio Principal",
      description: "Adoración, Predicación y Comunión"
    },
    wednesday: {
      time: "7:00 PM",
      service: "Estudio Bíblico",
      description: "Crecimiento espiritual en grupo"
    },
    friday: {
      time: "7:30 PM",
      service: "Noche de Adoración",
      description: "Música, oración y ministración"
    },
    saturday: {
      time: "6:00 PM",
      service: "Grupos de Hogar",
      description: "Comunión íntima y discipulado"
    }
  },

  // Configuración de transmisiones
  streaming: {
    isLive: false, // Cambiar a true cuando haya servicio en vivo
    platforms: {
      facebook: "https://facebook.com/iacymsantaanita/live",
      youtube: "https://youtube.com/@iacymsantaanita/live"
    },
    schedule: {
      sunday: "9:00 AM",
      wednesday: "7:00 PM",
      friday: "7:30 PM"
    }
  },

  // Información bancaria para aportes
  donations: {
    bank: {
      name: "Banco de Crédito del Perú",
      accountNumber: "123-456789-0-12",
      cci: "00212345678901234567",
      accountHolder: "Iglesia Alianza Cristiana y Misionera Santa Anita"
    },
    yape: "+51 999 123 456",
    plin: "+51 999 123 456"
  },

  // Configuración del sitio
  site: {
    url: "https://iacymsantaanita.org",
    title: "IACYM Santa Anita - Bienvenido a Casa",
    description: "Sitio web oficial de la Iglesia Alianza Cristiana y Misionera de Santa Anita. Una comunidad de fe, esperanza y amor.",
    keywords: "iglesia, Santa Anita, cristiana, misionera, alianza, fe, esperanza, amor, Lima, Perú",
    author: "IACYM Santa Anita",
    version: "1.0.0"
  },

  // Paleta de colores (para referencia)
  colors: {
    primary: "#002B49", // Azul profundo
    secondary: "#D9B870", // Dorado suave
    neutral: "#F5F5F5", // Gris claro
    white: "#FFFFFF",
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6"
  },

  // Configuración de funcionalidades
  features: {
    multiLanguage: false, // Activar cuando se implemente i18next
    darkMode: false, // Activar cuando se implemente modo oscuro
    notifications: true, // Notificaciones push
    calendar: true, // Integración con Google Calendar
    membershipSystem: false, // Sistema de membresía (futuro)
    onlineGiving: true, // Aportes online
    eventRegistration: true, // Registro a eventos
    prayerRequests: true, // Peticiones de oración
    resourceDownloads: true, // Descargas de recursos
    liveChat: false // Chat en vivo (futuro)
  }
}

export default siteConfig