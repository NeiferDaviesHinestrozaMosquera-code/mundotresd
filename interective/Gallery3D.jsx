import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  MapPin, 
  Calendar,
  Eye,
  Heart,
  Share2
} from 'lucide-react'

// Importar imágenes
import travelElements from '../assets/8gRxHLBQhS5B.jpg'
import travelBanner from '../assets/fADylx5Yox6n.jpg'
import travelItems from '../assets/pVkwzyX49BYf.jpg'
import responsiveDesign from '../assets/gzEG5fr7EAti.jpg'
import travelUI from '../assets/xJFNVZaxGRSA.jpg'

const Gallery3D = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const [favorites, setFavorites] = useState(new Set())

  const destinations = [
    {
      id: 1,
      name: "Bali, Indonesia",
      location: "Sudeste Asiático",
      price: "$1,299",
      originalPrice: "$1,599",
      duration: "7 días / 6 noches",
      rating: 4.9,
      reviews: 2847,
      image: travelBanner,
      description: "Paraíso tropical con templos místicos, playas de ensueño y cultura vibrante",
      highlights: ["Templos sagrados", "Playas paradisíacas", "Cultura balinesa", "Spa y wellness"],
      bestTime: "Abril - Octubre",
      activities: ["Surf", "Yoga", "Templos", "Gastronomía"]
    },
    {
      id: 2,
      name: "Santorini, Grecia",
      location: "Mar Egeo",
      price: "$1,899",
      originalPrice: "$2,299",
      duration: "5 días / 4 noches",
      rating: 4.8,
      reviews: 1923,
      image: travelElements,
      description: "Atardeceres únicos en las islas más románticas del mundo mediterráneo",
      highlights: ["Atardeceres épicos", "Arquitectura cicládica", "Vinos locales", "Playas únicas"],
      bestTime: "Mayo - Septiembre",
      activities: ["Fotografía", "Cata de vinos", "Cruceros", "Arqueología"]
    },
    {
      id: 3,
      name: "Machu Picchu, Perú",
      location: "Andes Peruanos",
      price: "$1,599",
      originalPrice: "$1,899",
      duration: "6 días / 5 noches",
      rating: 4.9,
      reviews: 3156,
      image: travelItems,
      description: "Aventura histórica en la ciudadela perdida de los Incas",
      highlights: ["Ciudadela inca", "Camino del Inca", "Cultura andina", "Paisajes únicos"],
      bestTime: "Mayo - Septiembre",
      activities: ["Trekking", "Historia", "Fotografía", "Aventura"]
    },
    {
      id: 4,
      name: "Tokio, Japón",
      location: "Asia Oriental",
      price: "$2,199",
      originalPrice: "$2,599",
      duration: "8 días / 7 noches",
      rating: 4.7,
      reviews: 2134,
      image: responsiveDesign,
      description: "Fusión perfecta entre tradición milenaria y tecnología futurista",
      highlights: ["Tecnología avanzada", "Cultura tradicional", "Gastronomía única", "Templos zen"],
      bestTime: "Marzo - Mayo, Septiembre - Noviembre",
      activities: ["Cultura", "Gastronomía", "Tecnología", "Templos"]
    },
    {
      id: 5,
      name: "Maldivas",
      location: "Océano Índico",
      price: "$3,299",
      originalPrice: "$3,899",
      duration: "7 días / 6 noches",
      rating: 4.9,
      reviews: 1567,
      image: travelUI,
      description: "Paraíso de aguas cristalinas y resorts de lujo sobre el océano",
      highlights: ["Aguas cristalinas", "Resorts de lujo", "Vida marina", "Privacidad total"],
      bestTime: "Noviembre - Abril",
      activities: ["Buceo", "Snorkel", "Spa", "Romántico"]
    }
  ]

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % destinations.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlay, destinations.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % destinations.length)
    setIsAutoPlay(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length)
    setIsAutoPlay(false)
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(id)) {
        newFavorites.delete(id)
      } else {
        newFavorites.add(id)
      }
      return newFavorites
    })
  }

  const currentDestination = destinations[currentIndex]

  return (
    <div className="relative w-full max-w-7xl mx-auto">
      {/* Main Gallery */}
      <div className="relative h-[600px] md:h-[700px] overflow-hidden rounded-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="relative w-full h-full">
              <img
                src={currentDestination.image}
                alt={currentDestination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
                  {/* Left Content */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-white"
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <span className="text-blue-400 font-medium">{currentDestination.location}</span>
                    </div>
                    
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                      {currentDestination.name}
                    </h2>
                    
                    <p className="text-lg md:text-xl text-gray-200 mb-6 max-w-lg">
                      {currentDestination.description}
                    </p>
                    
                    <div className="flex items-center space-x-6 mb-6">
                      <div className="flex items-center space-x-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-semibold">{currentDestination.rating}</span>
                        <span className="text-gray-300">({currentDestination.reviews} reseñas)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-5 h-5 text-blue-400" />
                        <span>{currentDestination.duration}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {currentDestination.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={index}
                          className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                  
                  {/* Right Content - Price Card */}
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="lg:flex lg:justify-end"
                  >
                    <Card className="bg-white/10 backdrop-blur-md border border-white/20 max-w-sm w-full">
                      <CardContent className="p-6">
                        <div className="text-center text-white">
                          <div className="flex items-center justify-center space-x-2 mb-4">
                            <span className="text-3xl font-bold">{currentDestination.price}</span>
                            <span className="text-lg text-gray-300 line-through">{currentDestination.originalPrice}</span>
                          </div>
                          <p className="text-sm text-gray-300 mb-4">por persona</p>
                          
                          <div className="flex space-x-2 mb-4">
                            <Button
                              onClick={() => toggleFavorite(currentDestination.id)}
                              variant="outline"
                              size="sm"
                              className="flex-1 border-white/30 text-white hover:bg-white/20"
                            >
                              <Heart 
                                className={`w-4 h-4 ${favorites.has(currentDestination.id) ? 'fill-current text-red-400' : ''}`} 
                              />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-white/30 text-white hover:bg-white/20"
                            >
                              <Share2 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-white/30 text-white hover:bg-white/20"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold">
                            Ver Detalles
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex justify-center mt-8 space-x-4 overflow-x-auto pb-4">
        {destinations.map((destination, index) => (
          <motion.button
            key={destination.id}
            onClick={() => goToSlide(index)}
            className={`relative flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden transition-all duration-300 ${
              index === currentIndex 
                ? 'ring-4 ring-blue-500 scale-110' 
                : 'hover:scale-105 opacity-70 hover:opacity-100'
            }`}
            whileHover={{ scale: index === currentIndex ? 1.1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            {index === currentIndex && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 border-2 border-blue-500 rounded-xl"
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Progress Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {destinations.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-blue-500 scale-125' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Auto-play Control */}
      <div className="flex justify-center mt-4">
        <Button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          variant="outline"
          size="sm"
          className="text-sm"
        >
          {isAutoPlay ? 'Pausar' : 'Reproducir'} Auto-play
        </Button>
      </div>
    </div>
  )
}

export default Gallery3D

