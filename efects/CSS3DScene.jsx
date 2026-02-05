import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

// Componente de avión 3D con CSS
function CSSAirplane({ className = "", style = {} }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      animate={{
        rotateY: [0, 360],
        y: [0, -20, 0],
      }}
      transition={{
        rotateY: { duration: 8, repeat: Infinity, ease: "linear" },
        y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="relative w-16 h-16 transform-gpu">
        {/* Fuselaje */}
        <div className="absolute top-6 left-6 w-4 h-8 bg-gray-300 rounded-full transform rotate-45" />
        {/* Alas */}
        <div className="absolute top-7 left-2 w-12 h-2 bg-gray-400 rounded-full" />
        {/* Cola */}
        <div className="absolute top-4 left-8 w-2 h-4 bg-gray-400 rounded-full transform rotate-45" />
      </div>
    </motion.div>
  )
}

// Componente de globo 3D con CSS
function CSSGlobe({ className = "", style = {} }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      animate={{
        rotateY: [0, 360],
        scale: [1, 1.1, 1],
      }}
      transition={{
        rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
        scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full relative overflow-hidden shadow-lg">
        {/* Continentes simulados */}
        <div className="absolute top-2 left-2 w-6 h-6 bg-green-500 rounded-full opacity-80" />
        <div className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 rounded-full opacity-80" />
        <div className="absolute top-8 right-1 w-3 h-3 bg-green-500 rounded-full opacity-80" />
        {/* Brillo */}
        <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full opacity-30" />
      </div>
    </motion.div>
  )
}

// Componente de maleta 3D con CSS
function CSSuitcase({ className = "", style = {}, color = "bg-yellow-600" }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      animate={{
        rotateX: [0, 10, 0],
        rotateZ: [0, -5, 5, 0],
        y: [0, -10, 0],
      }}
      transition={{
        rotateX: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        rotateZ: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="relative transform-gpu">
        {/* Cuerpo de la maleta */}
        <div className={`w-12 h-8 ${color} rounded-lg shadow-lg relative`}>
          {/* Asa */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-3 border-2 border-gray-800 rounded-t-lg" />
          {/* Esquinas */}
          <div className="absolute top-1 left-1 w-2 h-2 bg-gray-800 rounded-sm" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-gray-800 rounded-sm" />
          <div className="absolute bottom-1 left-1 w-2 h-2 bg-gray-800 rounded-sm" />
          <div className="absolute bottom-1 right-1 w-2 h-2 bg-gray-800 rounded-sm" />
          {/* Línea central */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-700 transform -translate-y-1/2" />
        </div>
      </div>
    </motion.div>
  )
}

// Componente de cámara 3D con CSS
function CSSCamera({ className = "", style = {} }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      animate={{
        rotateY: [0, 15, -15, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        rotateY: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="relative transform-gpu">
        {/* Cuerpo de la cámara */}
        <div className="w-14 h-10 bg-gray-800 rounded-lg shadow-lg relative">
          {/* Lente */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-black rounded-full">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gray-900 rounded-full">
              <div className="absolute top-1 left-1 w-2 h-2 bg-blue-400 rounded-full opacity-60" />
            </div>
          </div>
          {/* Flash */}
          <div className="absolute top-1 right-1 w-3 h-2 bg-white rounded-sm" />
          {/* Botón */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gray-600 rounded-full" />
        </div>
      </div>
    </motion.div>
  )
}

// Componente de isla tropical 3D con CSS
function CSSTropicalIsland({ className = "", style = {} }) {
  return (
    <motion.div
      className={`relative ${className}`}
      style={style}
      animate={{
        y: [0, -5, 0],
        rotateY: [0, 5, -5, 0],
      }}
      transition={{
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <div className="relative transform-gpu">
        {/* Base de la isla */}
        <div className="w-16 h-8 bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-full relative">
          {/* Palmera */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
            {/* Tronco */}
            <div className="w-1 h-6 bg-yellow-800 mx-auto" />
            {/* Hojas */}
            <div className="relative -top-1">
              <div className="absolute w-4 h-1 bg-green-500 rounded-full transform -rotate-45 -left-2" />
              <div className="absolute w-4 h-1 bg-green-500 rounded-full transform rotate-45 -right-2" />
              <div className="absolute w-4 h-1 bg-green-500 rounded-full transform -rotate-12 -left-1 -top-1" />
              <div className="absolute w-4 h-1 bg-green-500 rounded-full transform rotate-12 -right-1 -top-1" />
            </div>
          </div>
          {/* Agua alrededor */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-blue-400 rounded-full opacity-60" />
        </div>
      </div>
    </motion.div>
  )
}

// Componente principal de la escena 3D con CSS
function CSS3DScene({ className = "", style = {} }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div 
      className={`relative w-full h-full overflow-hidden ${className}`} 
      style={{ 
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        ...style 
      }}
    >
      {/* Fondo con gradiente animado */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-400 via-cyan-300 to-blue-500"
        animate={{
          background: [
            "linear-gradient(45deg, #3b82f6, #06b6d4, #3b82f6)",
            "linear-gradient(45deg, #06b6d4, #3b82f6, #06b6d4)",
            "linear-gradient(45deg, #3b82f6, #06b6d4, #3b82f6)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Elementos 3D flotantes */}
      <CSSAirplane 
        className="absolute top-20 left-10 z-10"
        style={{
          transform: `translateX(${mousePosition.x * 20}px) translateY(${mousePosition.y * 10}px)`
        }}
      />
      
      <CSSGlobe 
        className="absolute top-32 right-16 z-10"
        style={{
          transform: `translateX(${mousePosition.x * -15}px) translateY(${mousePosition.y * 15}px)`
        }}
      />
      
      <CSSuitcase 
        className="absolute bottom-32 left-20 z-10"
        color="bg-yellow-600"
        style={{
          transform: `translateX(${mousePosition.x * 25}px) translateY(${mousePosition.y * -20}px)`
        }}
      />
      
      <CSSuitcase 
        className="absolute bottom-20 right-32 z-10"
        color="bg-blue-600"
        style={{
          transform: `translateX(${mousePosition.x * -20}px) translateY(${mousePosition.y * 25}px)`
        }}
      />
      
      <CSSCamera 
        className="absolute top-40 left-1/2 transform -translate-x-1/2 z-10"
        style={{
          transform: `translateX(${mousePosition.x * 30}px) translateY(${mousePosition.y * -15}px) translateX(-50%)`
        }}
      />
      
      <CSSTropicalIsland 
        className="absolute bottom-16 left-1/2 transform -translate-x-1/2 z-10"
        style={{
          transform: `translateX(${mousePosition.x * -25}px) translateY(${mousePosition.y * 20}px) translateX(-50%)`
        }}
      />

      {/* Elementos decorativos adicionales */}
      <motion.div
        className="absolute top-16 right-20 w-8 h-8 bg-yellow-400 rounded-full opacity-70"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 6, repeat: Infinity, ease: "linear" }
        }}
        style={{
          transform: `translateX(${mousePosition.x * 15}px) translateY(${mousePosition.y * 10}px)`
        }}
      />
      
      <motion.div
        className="absolute bottom-40 right-10 w-6 h-6 bg-red-400 rounded-full opacity-60"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          x: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
        style={{
          transform: `translateX(${mousePosition.x * -10}px) translateY(${mousePosition.y * 15}px)`
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-16 w-4 h-4 bg-green-400 rounded-full opacity-50"
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, -180, -360],
        }}
        transition={{
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 8, repeat: Infinity, ease: "linear" }
        }}
        style={{
          transform: `translateX(${mousePosition.x * 20}px) translateY(${mousePosition.y * -10}px)`
        }}
      />

      {/* Partículas flotantes */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white rounded-full opacity-40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2
          }}
        />
      ))}
    </div>
  )
}

export default CSS3DScene

