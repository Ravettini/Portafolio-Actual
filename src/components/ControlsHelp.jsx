import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ControlsHelp = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Ocultar las instrucciones después de 5 segundos
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    setShowDetails(!showDetails);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-black/80 backdrop-blur-sm border border-blue-400/30 rounded-lg p-4 text-white max-w-md mx-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-lg font-orbitron font-semibold text-blue-400">
                🚀 Controles de Navegación
              </h3>
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-xs">←</span>
                </div>
                <span>Flecha izquierda - Planeta anterior</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-xs">→</span>
                </div>
                <span>Flecha derecha - Planeta siguiente</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-xs">↑/↓</span>
                </div>
                <span>Flechas arriba/abajo - Alternativa</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-6 bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-xs">🖱️</span>
                </div>
                <span>Click en planetas - Navegar directamente</span>
              </div>
            </div>
            
            <motion.button
              onClick={handleClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-3 py-2 bg-blue-600/30 hover:bg-blue-600/50 rounded text-sm font-medium transition-colors"
            >
              {showDetails ? 'Menos detalles' : 'Más detalles'}
            </motion.button>
            
            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 pt-3 border-t border-gray-600"
              >
                <p className="text-xs text-gray-300 mb-2">
                  <strong>Tip:</strong> También puedes usar el scroll del mouse para navegar automáticamente entre secciones.
                </p>
                <p className="text-xs text-gray-300 mb-2">
                  <strong>Planetas:</strong> Cada planeta representa una sección diferente de mi portfolio. Los planetas están basados en nuestro sistema solar.
                </p>
                <ul className="text-xs text-gray-300 space-y-1 ml-4">
                  <li>• Mercurio → Inicio</li>
                  <li>• Tierra → Sobre mí</li>
                  <li>• Marte → Proyectos (con lunas)</li>
                  <li>• Jupiter → Datos y estadísticas</li>
                  <li>• Saturno → Contacto (con anillos)</li>
                </ul>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ControlsHelp;


