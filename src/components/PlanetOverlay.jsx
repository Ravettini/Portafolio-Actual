import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionAbout from './SectionAbout';
import SectionProjects from './SectionProjects';
import SectionData from './SectionData';
import SectionContact from './SectionContact';

const PlanetOverlay = ({ collisionInfo, onClose }) => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (collisionInfo) {
      // Delay la aparición del contenido para dar tiempo a la animación
      const timer = setTimeout(() => {
        setShowContent(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
    }
  }, [collisionInfo]);

  if (!collisionInfo) return null;

  const getSectionContent = (planetIndex) => {
    switch (planetIndex) {
      case 0: // Mercurio - Inicio
        return {
          title: "🚀 Bienvenido al Espacio",
          description: "Bienvenido a mi universo digital. Aquí puedes explorar libremente cada sección."
        };
      case 1: // Tierra - Sobre mí
        return <SectionAbout />;
      case 2: // Marte - Proyectos
        return <SectionProjects />;
      case 3: // Jupiter - Datos
        return <SectionData />;
      case 4: // Saturno - Contacto
        return <SectionContact />;
      default:
        return null;
    }
  };

  const content = getSectionContent(collisionInfo.planetIndex);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="bg-gray-900/95 backdrop-blur-lg rounded-xl border border-white/10 max-w-4xl max-h-[80vh] overflow-auto w-full"
        >
          {/* Header */}
          <div className="sticky top-0 bg-gray-900/95 backdrop-blur-lg border-b border-white/10 p-6 rounded-t-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <span>🌍</span>
                  <span>{collisionInfo.planetName}</span>
                </h2>
                <p className="text-gray-400 mt-1">
                  Has llegado al planeta {collisionInfo.planetName.toLowerCase()}
                </p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <AnimatePresence>
              {showContent && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  {collisionInfo.planetIndex === 0 ? (
                    <div className="text-center py-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="text-6xl mb-4"
                      >
                        🌟
                      </motion.div>
                      <h3 className="text-xl font-semibold text-white mb-4">
                        {content.title}
                      </h3>
                      <p className="text-gray-300">
                        {content.description}
                      </p>
                      <div className="mt-6 p-4 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                        <h4 className="font-semibold text-blue-400 mb-2">Controles de nave espacial:</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                          <div>WASD - Movimiento</div>
                          <div>Space/Shift - Ascender/Descender</div>
                          <div>Mouse - Mirar alrededor</div>
                          <div>R - Reset posición</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {content}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PlanetOverlay;


