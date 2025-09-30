import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const InitialControlsMessage = ({ onClose }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Auto-ocultar después de 10 segundos
    const timer = setTimeout(() => {
      setShow(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    if (onClose) onClose();
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={handleClose}
        >
          <motion.div
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            exit={{ y: 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-md rounded-2xl p-4 sm:p-6 lg:p-8 max-w-4xl mx-2 sm:mx-4 max-h-[90vh] overflow-y-auto border border-purple-400/30 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="text-center mb-4 sm:mb-6 lg:mb-8">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2"
              >
                🚀 Bienvenido al Espacio
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-lg sm:text-xl text-purple-200"
              >
                Explora mi universo digital
              </motion.p>
            </div>

            {/* Controles principales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6 lg:mb-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="bg-blue-800/40 rounded-xl p-4 sm:p-6 border border-blue-400/30"
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-blue-300 mb-3 sm:mb-4 flex items-center">
                  🎮 Controles de Nave
                </h3>
                <div className="space-y-2 sm:space-y-3 text-left">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-400 font-mono text-sm sm:text-lg">Click</span>
                    <span className="text-white text-sm sm:text-base">Bloquear cursor y rotar nave</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-400 font-mono text-sm sm:text-lg">WASD</span>
                    <span className="text-white text-sm sm:text-base">Mover nave</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-400 font-mono text-sm sm:text-lg">Space/Shift</span>
                    <span className="text-white text-sm sm:text-base">Subir/Bajar</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-400 font-mono text-sm sm:text-lg">Ambos botones + Mouse</span>
                    <span className="text-white text-sm sm:text-base">Cámara libre</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-green-400 font-mono text-sm sm:text-lg">ESC</span>
                    <span className="text-white text-sm sm:text-base">Salir del modo de bloqueo</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="bg-purple-800/40 rounded-xl p-4 sm:p-6 border border-purple-400/30"
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-purple-300 mb-3 sm:mb-4 flex items-center">
                  🌍 Interacción con Planetas
                </h3>
                <div className="space-y-2 sm:space-y-3 text-left">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-yellow-400 font-mono text-sm sm:text-lg">ENTER</span>
                    <span className="text-white text-sm sm:text-base">Interactuar con planeta cercano</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-yellow-400 font-mono text-sm sm:text-lg">Acercarse</span>
                    <span className="text-white text-sm sm:text-base">Ver indicador verde de proximidad</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-yellow-400 font-mono text-sm sm:text-lg">Colisiones</span>
                    <span className="text-white text-sm sm:text-base">La nave rebota en planetas</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-yellow-400 font-mono text-sm sm:text-lg">R</span>
                    <span className="text-white text-sm sm:text-base">Reset posición</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Secciones disponibles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="bg-gradient-to-r from-green-800/40 to-emerald-800/40 rounded-xl p-4 sm:p-6 border border-green-400/30"
            >
              <h3 className="text-xl sm:text-2xl font-semibold text-green-300 mb-3 sm:mb-4 flex items-center">
                🪐 Secciones Disponibles
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 text-center">
                <div className="bg-white/10 rounded-lg p-2 sm:p-3">
                  <div className="text-xl sm:text-2xl mb-1">🚀</div>
                  <div className="text-xs sm:text-sm text-white font-semibold">Inicio</div>
                </div>
                <div className="bg-white/10 rounded-lg p-2 sm:p-3">
                  <div className="text-xl sm:text-2xl mb-1">👤</div>
                  <div className="text-xs sm:text-sm text-white font-semibold">Sobre mí</div>
                </div>
                <div className="bg-white/10 rounded-lg p-2 sm:p-3">
                  <div className="text-xl sm:text-2xl mb-1">💼</div>
                  <div className="text-xs sm:text-sm text-white font-semibold">Proyectos</div>
                </div>
                <div className="bg-white/10 rounded-lg p-2 sm:p-3">
                  <div className="text-xl sm:text-2xl mb-1">📊</div>
                  <div className="text-xs sm:text-sm text-white font-semibold">Datos</div>
                </div>
                <div className="bg-white/10 rounded-lg p-2 sm:p-3">
                  <div className="text-xl sm:text-2xl mb-1">📧</div>
                  <div className="text-xs sm:text-sm text-white font-semibold">Contacto</div>
                </div>
              </div>
            </motion.div>

            {/* Botón de cierre */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="text-center mt-4 sm:mt-6 lg:mt-8"
            >
              <button
                onClick={handleClose}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
              >
                ¡Comenzar Exploración! 🚀
              </button>
              <p className="text-xs sm:text-sm text-gray-300 mt-2">
                Este mensaje se ocultará automáticamente en 10 segundos
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InitialControlsMessage;
