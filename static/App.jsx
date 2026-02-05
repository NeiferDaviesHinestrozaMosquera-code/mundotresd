import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { 
  Plane, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Camera, 
  Mountain, 
  Waves,
  Sun,
  Menu,
  X,
  Phone,
  Mail,
  Globe,
  Award,
  Shield,
  Clock,
  Headphones
} from 'lucide-react'
import ContactForm from './components/ContactForm.jsx'
import Gallery3D from './components/Gallery3D.jsx'
import CSS3DScene from './components/CSS3DScene.jsx'
import './App.css'

// Importar imágenes
import travelElements from './assets/8gRxHLBQhS5B.jpg'
import travelBanner from './assets/fADylx5Yox6n.jpg'
import travelItems from './assets/pVkwzyX49BYf.jpg'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDestination, setActiveDestination] = useState(0)
  const { scrollYProgress } = useScroll()
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const destinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      price: "$1,299",
      duration: "7 días",
      rating: 4.9,
      image: travelBanner,
      description: "Paraíso tropical con templos místicos y playas de ensueño"
    },
    {
      id: 2,
      name: "Santorini, Grecia",
      price: "$1,899",
      duration: "5 días",
      rating: 4.8,
      image: travelElements,
      description: "Atardeceres únicos en las islas más románticas del mundo"
    },
    {
      id: 3,
      name: "Machu Picchu, Perú",
      price: "$1,599",
      duration: "6 días",
      rating: 4.9,
      image: travelItems,
      description: "Aventura histórica en la ciudadela perdida de los Incas"
    }
  ]

  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Vuelos",
      description: "Las mejores tarifas aéreas del mercado"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Hoteles",
      description: "Alojamientos únicos y confortables"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Tours",
      description: "Experiencias guiadas inolvidables"
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Aventuras",
      description: "Actividades extremas y emocionantes"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Seguros",
      description: "Protección completa para tu viaje"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Soporte",
      description: "Asistencia las 24 horas del día"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Experiencias VIP",
      description: "Servicios premium y exclusivos"
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Consultoría",
      description: "Asesoramiento personalizado experto"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDestination((prev) => (prev + 1) % destinations.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [destinations.length])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Viajes Aventura 3D
              </span>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-blue-600 transition-colors">Inicio</a>
              <a href="#destinos" className="text-gray-700 hover:text-blue-600 transition-colors">Destinos</a>
              <a href="#servicios" className="text-gray-700 hover:text-blue-600 transition-colors">Servicios</a>
              <a href="#contacto" className="text-gray-700 hover:text-blue-600 transition-colors">Contacto</a>
              <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                Reservar Ahora
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-white/20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="px-4 py-4 space-y-4">
              <a href="#inicio" className="block text-gray-700 hover:text-blue-600 transition-colors">Inicio</a>
              <a href="#destinos" className="block text-gray-700 hover:text-blue-600 transition-colors">Destinos</a>
              <a href="#servicios" className="block text-gray-700 hover:text-blue-600 transition-colors">Servicios</a>
              <a href="#contacto" className="block text-gray-700 hover:text-blue-600 transition-colors">Contacto</a>
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                Reservar Ahora
              </Button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section with 3D Background */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Escena 3D de fondo */}
        <div className="absolute inset-0 z-0">
          <CSS3DScene />
        </div>
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/30 via-transparent to-blue-900/50 z-10" />

        <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <motion.h1 
            className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">Descubre el</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Mundo en 3D
            </span>
          </motion.h1>

          <motion.p 
            className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Vive experiencias únicas con nuestra tecnología inmersiva y destinos extraordinarios
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-lg px-8 py-3">
              <Plane className="w-5 h-5 mr-2" />
              Explorar Destinos
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-3">
              <Camera className="w-5 h-5 mr-2" />
              Ver Tours Virtuales
            </Button>
          </motion.div>
          
          {/* Indicador de scroll */}
          <motion.div 
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <motion.div 
                className="w-1 h-3 bg-white rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinos" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Destinos <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Populares</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explora los lugares más increíbles del mundo con nuestros paquetes exclusivos
            </p>
          </motion.div>

          <Gallery3D />
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Nuestros <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Servicios</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para tu viaje perfecto en un solo lugar
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="text-center group"
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50 h-full">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "10K+", label: "Clientes Felices" },
              { number: "150+", label: "Destinos" },
              { number: "25+", label: "Países" },
              { number: "99%", label: "Satisfacción" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <div className="text-3xl sm:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              ¿Listo para tu <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Aventura?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Contáctanos y comienza a planificar el viaje de tus sueños
            </p>
          </motion.div>

          <ContactForm />

          {/* Contact Info */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Teléfono</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600">info@viajesaventura3d.com</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Sitio Web</h3>
              <p className="text-gray-600">www.viajesaventura3d.com</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Plane className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">Viajes Aventura 3D</span>
              </div>
              <p className="text-gray-400">
                Tu agencia de viajes especializada en experiencias inmersivas y destinos únicos.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Destinos</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Europa</li>
                <li>Asia</li>
                <li>América</li>
                <li>África</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Servicios</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Vuelos</li>
                <li>Hoteles</li>
                <li>Tours</li>
                <li>Seguros</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2 text-gray-400">
                <li>+1 (555) 123-4567</li>
                <li>info@viajesaventura3d.com</li>
                <li>Lunes - Viernes: 9AM - 6PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Viajes Aventura 3D. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

