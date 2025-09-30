import { motion } from 'framer-motion';

const SpaceHUD = ({ spaceshipPosition, velocity, collisionInfo }) => {
  const speed = Math.sqrt(velocity[0]**2 + velocity[1]**2 + velocity[2]**2);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Radary/Status panel arriba izquierda - OCULTO */}
      {/* <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
        className="absolute top-4 left-4 bg-black/20 backdrop-blur-sm border border-green-400/20 rounded-lg p-3 text-green-400 min-w-[200px]"
      >
        <div className="text-xs font-mono space-y-1">
          <div className="flex justify-between">
            <span>VELOCIDAD:</span>
            <span className="text-green-300">{(speed * 100).toFixed(1)} px/s</span>
          </div>
          <div className="flex justify-between">
            <span>ALTITUD:</span>
            <span className="text-green-300">{spaceshipPosition[1].toFixed(1)}m</span>
          </div>
          <div className="flex justify-between">
            <span>X:</span>
            <span className="text-green-300">{spaceshipPosition[0].toFixed(1)}</span>
          </div>
          <div className="flex justify-between">
            <span>Y:</span>
            <span className="text-green-300">{spaceshipPosition[1].toFixed(1)}</span>
          </div>
          <div className="flex justify-between">
            <span>Z:</span>
            <span className="text-green-300">{spaceshipPosition[2].toFixed(1)}</span>
          </div>
        </div>
        
        <div className="mt-2">
          <div className="flex justify-between text-xs mb-1">
            <span>SPEED</span>
            <span>{(speed * 100).toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-700 h-1 rounded">
            <motion.div
              className={`h-1 rounded transition-colors ${
                speed > 0.08 ? 'bg-red-400' : speed > 0.05 ? 'bg-yellow-400' : 'bg-green-400'
              }`}
              style={{ width: `${Math.min(speed * 1250, 100)}%` }}
            />
          </div>
        </div>
      </motion.div> */}

      {/* Instrucciones arriba derecha - Más transparente */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm border border-blue-400/20 rounded-lg p-3 text-blue-400 max-w-[250px]"
      >
        <h3 className="text-sm font-semibold mb-2">🎮 CONTROLES</h3>
        <div className="text-xs space-y-1">
          <div><span className="text-blue-300">W/A/S/D</span> - Movimiento</div>
          <div><span className="text-blue-300">Space</span> - Ascender</div>
          <div><span className="text-blue-300">Shift</span> - Descender</div>
          <div><span className="text-blue-300">Mouse</span> - Mirar</div>
          <div><span className="text-blue-300">R</span> - Reset posición</div>
          <div><span className="text-blue-300">ESC</span> - Pausar</div>
        </div>
      </motion.div>

      {/* Indicador de proximidad de planeta */}
      {collisionInfo && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600/80 to-pink-600/80 backdrop-blur-sm border border-purple-400/50 rounded-lg p-4 text-white text-center"
        >
          <div className="text-sm font-semibold mb-1">
            🌍 {collisionInfo.planetName}
          </div>
          <div className="text-xs opacity-80">
            Distancia: {collisionInfo.distance.toFixed(1)} unidades
          </div>
          <div className="text-xs mt-2 opacity-60 animate-pulse">
            ⌨️ PRESIONA ENTER PARA EXPLORAR
          </div>
        </motion.div>
      )}

      {/* Crosshair indicador de mira */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="w-4 h-4 border border-white/30 rounded-full">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-white rounded-full"></div>
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-0.5 bg-white/20 absolute top-1/2 left-1/2 transform -translate-x-1/2"></div>
          <div className="w-0.5 h-8 bg-white/20 absolute left-1/2 top-1/2 transform -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default SpaceHUD;
