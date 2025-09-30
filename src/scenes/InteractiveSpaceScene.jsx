import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import CustomStars from '../components/CustomStars';
import Planet from '../components/Planet';
import Spaceship from '../components/Spaceship';
import CameraController from '../components/CameraController';
import { useSpaceNavigation } from '../hooks/useSpaceNavigation';
import { usePlanetCollision } from '../hooks/usePlanetCollision';
import PlanetOverlay from '../components/PlanetOverlay';
import SpaceHUD from '../components/SpaceHUD';
import SpaceStartInstructions from '../components/SpaceStartInstructions';
import InitialControlsMessage from '../components/InitialControlsMessage';
import Sun from '../components/Sun';
import AsteroidField from '../components/AsteroidField';

const SpaceSceneContent = ({ onPlanetClick, onSceneDataUpdate }) => {
  // Configuración de planetas
  const planets = [
    { 
      position: [0, 0, -15], 
      planetType: 'mercury', 
      label: 'Inicio', 
      radius: 1.2 
    },
    { 
      position: [-20, 0, -10], 
      planetType: 'earth', 
      label: 'Sobre mí', 
      radius: 1.5 
    },
    { 
      position: [18, 0, -8], 
      planetType: 'mars', 
      label: 'Proyectos', 
      radius: 1.3 
    },
    { 
      position: [0, 0, -25], 
      planetType: 'jupiter', 
      label: 'Datos', 
      radius: 2.2 
    },
    { 
      position: [0, -12, -12], 
      planetType: 'saturn', 
      label: 'Contacto', 
      radius: 1.8 
    },
  ];

  // Hook de navegación espacial (pasar planetas para colisiones)
  const { 
    spaceshipPosition, 
    spaceshipRotation, 
    velocity, 
    controlsEnabled,
    mouseDelta,
    mouseButtons,
    playClickSound,
    playHoverSound
  } = useSpaceNavigation(planets);

  // Hook de detección de colisiones
  const { collisionInfo, activeSection, isColliding } = usePlanetCollision(spaceshipPosition, planets);

  // Comunicar datos al componente padre para el HUD
  useEffect(() => {
    if (onSceneDataUpdate) {
      onSceneDataUpdate({
        spaceshipPosition,
        velocity,
        collisionInfo
      });
    }
  }, [spaceshipPosition, velocity, collisionInfo, onSceneDataUpdate]);

  // Manejar interacción con planetas por proximidad
  useEffect(() => {
    const handlePlanetInteraction = () => {
      // Buscar el planeta más cercano
      const spaceshipPos = new THREE.Vector3(...spaceshipPosition);
      let closestPlanet = null;
      let closestDistance = Infinity;
      
      planets.forEach((planet, index) => {
        const planetPos = new THREE.Vector3(...planet.position);
        const distance = spaceshipPos.distanceTo(planetPos);
        const interactionDistance = planet.radius * 4;
        
        if (distance < interactionDistance && distance < closestDistance) {
          closestPlanet = { index, ...planet };
          closestDistance = distance;
        }
      });
      
      if (closestPlanet) {
        handlePlanetClick(closestPlanet.index);
      }
    };

    window.addEventListener('planetInteraction', handlePlanetInteraction);
    
    return () => {
      window.removeEventListener('planetInteraction', handlePlanetInteraction);
    };
  }, [spaceshipPosition, planets]);

  const handlePlanetClick = (planetIndex) => {
    const planet = planets[planetIndex];
    const planetInfo = {
      planetIndex,
      planetName: planet.label,
      planetType: planet.planetType,
      distance: 0, // No importa la distancia para el click directo
      interactionRadius: planet.radius + 2.5
    };
    if (onPlanetClick) {
      onPlanetClick(planetInfo);
    }
  };

  return (
    <>
      {/* Estrellas de fondo personalizadas */}
      <CustomStars count={8000} radius={400} />

      {/* Sol */}
      <Sun position={[0, 0, -80]} />

      {/* Campo de asteroides */}
      <AsteroidField count={30} radius={50} />

      {/* Iluminación del espacio */}
      <ambientLight intensity={0.4} />
      
      {/* Luz del Sol */}
      <pointLight 
        position={[0, 0, -80]} 
        intensity={1.8} 
        color="#FFD700" 
        distance={300}
        decay={0.8}
      />
      
      {/* Luces ambientales adicionales */}
      <pointLight position={[20, 20, 20]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-20, -20, -20]} intensity={1.0} color="#4A90E2" />
      <pointLight position={[0, 20, -10]} intensity={0.8} color="#FF9800" />

      {/* Cámara que sigue a la nave */}
      <CameraController 
        spaceshipPosition={spaceshipPosition}
        spaceshipRotation={spaceshipRotation}
        mouseDelta={mouseDelta}
        velocity={velocity}
        mouseButtons={mouseButtons}
      />

      {/* Nave espacial */}
      <Spaceship 
        position={spaceshipPosition} 
        rotation={spaceshipRotation}
        velocity={velocity}
      />

      {/* Planetas */}
      {planets.map((planet, index) => (
        <Planet
          key={index}
          position={planet.position}
          radius={planet.radius}
          planetType={planet.planetType}
          rotationSpeed={0.003 + index * 0.001}
          label={planet.label}
          isActive={isColliding && collisionInfo?.planetIndex === index}
          hasMoons={planet.planetType === 'mars'}
          moonCount={2}
          onClick={() => handlePlanetClick(index)}
          onPlaySound={playClickSound}
          spaceshipPosition={spaceshipPosition}
        />
      ))}

      {/* Etiquetas permanentes de planetas usando HTML - siempre visibles */}
      {planets.map((planet, index) => (
        <Html
          key={`label-${index}`}
          position={[planet.position[0], planet.position[1] + planet.radius + 2.5, planet.position[2]]}
          center
          distanceFactor={10}
          zIndexRange={[100, 0]}
        >
          <div style={{
            background: 'rgba(0, 0, 0, 0.85)',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '8px',
            fontSize: '24px',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.5)',
            pointerEvents: 'none',
            userSelect: 'none'
          }}>
            {planet.label}
          </div>
        </Html>
      ))}

      {/* Indicador de controles */}
      {controlsEnabled && (
        <Text
          position={[0, -8, 0]}
          fontSize={0.4}
          color="#00E676"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          🎮 S adelante+subir • W atrás+bajar • A derecha • D izquierda • Mouse rotar nave • Ambos botones mouse cámara libre • Click planetas • R reset • ESC pausar
        </Text>
      )}

      {/* Indicador cuando los controles están deshabilitados */}
      {!controlsEnabled && (
        <Text
          position={[0, 0, 0]}
          fontSize={0.6}
          color="#FF6B6B"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="#000000"
        >
          ⏸️ Controles pausados • Presiona ESC para continuar
        </Text>
      )}

      {/* Indicador de colisión con planeta */}
      {isColliding && (
        <Text
          position={[0, spaceshipPosition[1] + 3, spaceshipPosition[2]]}
          fontSize={0.5}
          color="#00E676"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          🌍 Cerca de {collisionInfo.planetName}
        </Text>
      )}

      {/* Partículas espaciales */}
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
          ]}
        >
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial 
            color="#ffffff" 
            transparent 
            opacity={Math.random() * 0.5 + 0.2}
          />
        </mesh>
      ))}

      {/* Nebulosa de fondo - Removida */}
    </>
  );
};

const InteractiveSpaceScene = () => {
  const [showPlanetOverlay, setShowPlanetOverlay] = useState(false);
  const [selectedPlanetInfo, setSelectedPlanetInfo] = useState(null);
  const [showInitialMessage, setShowInitialMessage] = useState(true);
  const [sceneData, setSceneData] = useState({
    spaceshipPosition: [0, 0, -8],
    velocity: [0, 0, 0],
    collisionInfo: null
  });

  return (
    <>
      {/* Instrucciones iniciales */}
      <SpaceStartInstructions />
      
      {/* Mensaje inicial de controles */}
      {showInitialMessage && (
        <InitialControlsMessage onClose={() => setShowInitialMessage(false)} />
      )}
      
      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, -8], fov: 75 }}
          style={{ background: 'transparent' }}
          dpr={1}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            toneMapping: 0,
            toneMappingExposure: 1
          }}
          onPointerDown={(event) => {
            // Solicitar bloqueo del cursor para mejor control de mouse
            event.target.requestPointerLock = event.target.requestPointerLock || 
                                           event.target.mozRequestPointerLock || 
                                           event.target.webkitRequestPointerLock;
            if (event.target.requestPointerLock) {
              event.target.requestPointerLock();
            }
          }}
        >
          <Suspense fallback={null}>
            <SpaceSceneContent 
              onPlanetClick={(planetInfo) => {
                setSelectedPlanetInfo(planetInfo);
                setShowPlanetOverlay(true);
              }}
              onSceneDataUpdate={(data) => setSceneData(data)}
            />
          </Suspense>
        </Canvas>
      </div>
      
      {/* HUD Espacial */}
      <SpaceHUD 
        spaceshipPosition={sceneData.spaceshipPosition}
        velocity={sceneData.velocity}
        collisionInfo={sceneData.collisionInfo}
      />
      
      {/* Overlay del planeta */}
      {showPlanetOverlay && selectedPlanetInfo && (
        <PlanetOverlay
          collisionInfo={selectedPlanetInfo}
          onClose={() => {
            setShowPlanetOverlay(false);
            setSelectedPlanetInfo(null);
          }}
        />
      )}
    </>
  );
};

export default InteractiveSpaceScene;
