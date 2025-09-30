import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const SpaceStartInstructions = () => {
  const [showInstructions, setShowInstructions] = useState(true);

  useEffect(() => {
    // Ocultar instrucciones después de 8 segundos o cuando el usuario hace click
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 8000);

    const handleClick = () => {
      setShowInstructions(false);
    };

    const handleAnyMovement = () => {
      setShowInstructions(false);
    };

    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleAnyMovement);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleAnyMovement);
    };
  }, []);

  return (
    <AnimatePresence>
      {showInstructions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -20 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-gradient-to-br from-blue-900/90 to-purple-900/90 border-2 border-blue-400/50 rounded-2xl p-8 text-white text-center max-w-2xl mx-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-6xl mb-6"
            >
              🚀
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="text-3xl font-bold mb-4 font-orbitron"
            >
              ¡Bienvenido al Espacio!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-lg mb-6 text-gray-200"
            >
              Ahora puedes pilotar tu propia nave espacial y explorar libremente el Universe de mi portfolio.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="grid grid-cols-2 gap-6 text-sm mb-6"
            >
              <div className="bg-blue-800/30 rounded-lg p-4 border border-blue-400/30">
                <h3 className="font-semibold mb-3 text-blue-300">🎮 Controles de Movimiento</h3>
                <div className="space-y-1 text-left">
                  <div><span className="text-yellow-400">S</span> - Adelante + Subir</div>
                  <div><span className="text-yellow-400">W</span> - Atrás + Bajar</div>
                  <div><span className="text-yellow-400">A</span> - Derecha</div>
                  <div><span className="text-yellow-400">D</span> - Izquierda</div>
                  <div><span className="text-yellow-400">Space</span> - Ascender</div>
                  <div><span className="text-yellow-400">Shift</span> - Descender</div>
                </div>
              </div>

              <div className="bg-purple-800/30 rounded-lg p-4 border border-purple-400/30">
                <h3 className="font-semibold mb-3 text-purple-300">🖱️ Controles de Nave</h3>
                <div className="space-y-1 text-left">
                  <div><span className="text-green-400">Click + Mouse</span> - Bloquear cursor y rotar nave</div>
                  <div><span className="text-green-400">Ambos botones + Mouse</span> - Cámara libre</div>
                  <div><span className="text-green-400">Acercarse + Enter</span> - Interactuar con planetas</div>
                  <div><span className="text-green-400">R</span> - Reset posición</div>
                  <div><span className="text-green-400">ESC</span> - Salir del modo de bloqueo</div>
                  <div><span className="text-green-400">Colisiones</span> - La nave rebota en planetas</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="bg-yellow-800/30 border border-yellow-400/50 rounded-lg p-3"
            >
              <p className="text-yellow-200 font-medium">
                💡 Consejo: Acércate a los planetas y presiona ENTER cuando veas el indicador verde
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="text-xs text-gray-400 mt-4"
            >
              Esta instrucción desaparecerá automáticamente o presiona cualquier tecla para empezar
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SpaceStartInstructions;
