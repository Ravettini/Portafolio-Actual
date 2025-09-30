import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, useProgress } from '@react-three/drei';
import Navbar from './components/Navbar';
import SectionIntro from './components/SectionIntro';
import SectionAbout from './components/SectionAbout';
import SectionProjects from './components/SectionProjects';
import SectionData from './components/SectionData';
import SectionContact from './components/SectionContact';
import UniverseScene from './scenes/UniverseScene';
import InteractiveSpaceScene from './scenes/InteractiveSpaceScene';
import { useGameMode } from './hooks/useGameMode';
 import './styles/globals.css';

// Componente de carga
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center space-y-4">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-white font-orbitron">
          Cargando universo... {Math.round(progress)}%
        </div>
      </div>
    </Html>
  );
}

function App() {
  const { gameMode, showContent, switchToGameMode, switchToWebMode } = useGameMode();

  return (
    <div className="App">
      {/* Modo Nave Espacial */}
      {gameMode && (
        <InteractiveSpaceScene />
      )}

      {/* Modo Web Tradicional */}
      {showContent && (
        <>
          {/* Navbar */}
          <Navbar />


          {/* Canvas 3D de fondo para modo web */}
          <div className="fixed inset-0 z-0">
            <Canvas
              camera={{ position: [0, 0, 5], fov: 75 }}
              style={{ background: 'transparent' }}
            >
              <Suspense fallback={<Loader />}>
                <UniverseScene />
              </Suspense>
            </Canvas>
          </div>

          {/* Contenido de las secciones */}
          <div className="relative z-10">
            <SectionIntro onStartGameMode={switchToGameMode} />
            <SectionAbout />
            <SectionProjects />
            <SectionData />
            <SectionContact />
          </div>

          {/* Footer */}
          <footer className="relative z-10 bg-black/50 backdrop-blur-sm border-t border-white/10 py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="text-gray-400">
                © 2024 Ignacio Ravettini. Desarrollado con React Three Fiber y mucho ☕
              </p>
              <div className="mt-2 text-xs text-gray-500">
                🎮 Usa las flechas del teclado para navegar entre planetas • 🖱️ Haz clic en los planetas para viajar directamente
              </div>
              <button
                onClick={switchToWebMode}
                className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              >
                🚀 Activar modo nave espacial
              </button>
            </div>
          </footer>
        </>
      )}

      {/* Botón para volver al modo web desde el espacio */}
      {gameMode && (
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={switchToWebMode}
            className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-black/90 transition-colors border border-white/20"
          >
            🌍 Volver al sitio web
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
