import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Stars, OrbitControls, Text } from '@react-three/drei';
import Planet from '../components/Planet';
import Spaceship from '../components/Spaceship';

const UniverseScene = () => {
  const { camera } = useThree();
  const [currentSection, setCurrentSection] = useState(0);
  const [spaceshipPosition, setSpaceshipPosition] = useState([0, 0, 5]);
  const [keyboardControls, setKeyboardControls] = useState(false);
  
  // Planetas del sistema solar realistas
  const planetConfigurations = [
    { 
      position: [0, 0, -10], 
      planetType: 'mercury', 
      label: 'Inicio', 
      radius: 1.2 
    }, // Intro - Mercurio
    { 
      position: [-15, 0, -5], 
      planetType: 'earth', 
      label: 'Sobre mí', 
      radius: 1.5 
    }, // About - Tierra
    { 
      position: [15, 0, -5], 
      planetType: 'mars', 
      label: 'Proyectos', 
      radius: 1.3 
    }, // Projects - Marte
    { 
      position: [0, 0, -20], 
      planetType: 'jupiter', 
      label: 'Datos', 
      radius: 2.2 
    }, // Data - Jupiter
    { 
      position: [0, -10, -10], 
      planetType: 'saturn', 
      label: 'Contacto', 
      radius: 1.8 
    }, // Contact - Saturno
  ];

  // Configuración de la nave espacial para cada sección
  const spaceshipConfigs = [
    { position: [0, 0, 5], rotation: [0, 0, 0] },
    { position: [-12, 0, 0], rotation: [0, Math.PI / 4, 0] },
    { position: [12, 0, 0], rotation: [0, -Math.PI / 4, 0] },
    { position: [0, 0, -15], rotation: [0, Math.PI, 0] },
    { position: [0, -7, 0], rotation: [Math.PI / 6, 0, 0] },
  ];

  // Navegación por teclado
  useEffect(() => {
    const handleKeyPress = (event) => {
      let newSection = currentSection;
      
      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          newSection = Math.min(currentSection + 1, planetConfigurations.length - 1);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          newSection = Math.max(currentSection - 1, 0);
          break;
        case 'ArrowUp':
          event.preventDefault();
          newSection = Math.max(currentSection - 1, 0);
          break;
        case 'ArrowDown':
          event.preventDefault();
          newSection = Math.min(currentSection + 1, planetConfigurations.length - 1);
          break;
        default:
          return;
      }
      
      if (newSection !== currentSection) {
        setCurrentSection(newSection);
        setKeyboardControls(true);
        
        // Scroll to section
        const sections = ['intro', 'about', 'projects', 'data', 'contact'];
        const element = document.getElementById(sections[newSection]);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Reset keyboard controls indicator after 2 seconds
        setTimeout(() => setKeyboardControls(false), 2000);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSection]);

  // Detectar sección activa basada en scroll (para navegación automática)
  useEffect(() => {
    if (!keyboardControls) {
      const handleScroll = () => {
        const sections = ['intro', 'about', 'projects', 'data', 'contact'];
        const scrollPosition = window.scrollY + window.innerHeight / 2;
        
        for (let i = sections.length - 1; i >= 0; i--) {
          const element = document.getElementById(sections[i]);
          if (element && element.offsetTop <= scrollPosition) {
            if (currentSection !== i) {
              setCurrentSection(i);
            }
            break;
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [currentSection, keyboardControls]);

  // Animar cámara y nave espacial
  useFrame((state) => {
    const targetPosition = spaceshipConfigs[currentSection];
    
    // Interpolar posición de la nave espacial
    setSpaceshipPosition(prev => [
      prev[0] + (targetPosition.position[0] - prev[0]) * 0.03,
      prev[1] + (targetPosition.position[1] - prev[1]) * 0.03,
      prev[2] + (targetPosition.position[2] - prev[2]) * 0.03,
    ]);

    // Mover cámara para seguir la nave
    const cameraTarget = [
      spaceshipPosition[0],
      spaceshipPosition[1] + 2,
      spaceshipPosition[2] + 8
    ];

    camera.position.lerp(
      { x: cameraTarget[0], y: cameraTarget[1], z: cameraTarget[2] },
      0.03
    );

    // Hacer que la cámara mire hacia la nave
    camera.lookAt(spaceshipPosition[0], spaceshipPosition[1], spaceshipPosition[2]);
  });

  return (
    <>
      {/* Fondo de estrellas */}
      <Stars
        radius={300}
        depth={60}
        count={20000}
        factor={7}
        saturation={0}
        fade={true}
        speed={1}
      />

      {/* Iluminación mejorada */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#4A90E2" />
      <pointLight position={[0, 10, -5]} intensity={0.5} color="#FF9800" />

      {/* Nave espacial */}
      <Spaceship 
        position={spaceshipPosition} 
        rotation={spaceshipConfigs[currentSection].rotation}
      />

      {/* Planetas del sistema solar */}
      {planetConfigurations.map((planet, index) => (
        <Planet
          key={index}
          position={planet.position}
          radius={planet.radius}
          planetType={planet.planetType}
          rotationSpeed={0.005 + index * 0.002}
          label={planet.label}
          isActive={currentSection === index}
          hasMoons={planet.planetType === 'mars'} // Solo Marte tiene lunas
          moonCount={2}
          onClick={() => {
            setCurrentSection(index);
            const sections = ['intro', 'about', 'projects', 'data', 'contact'];
            const element = document.getElementById(sections[index]);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }}
        />
      ))}

      {/* Indicador de controles de teclado */}
      {keyboardControls && (
        <Text
          position={[0, -8, 0]}
          fontSize={0.5}
          color="#00E676"
          anchorX="center"
          anchorY="middle"
        >
          🎮 Usa las flechas del teclado para navegar
        </Text>
      )}

      {/* Partículas flotantes espaciales */}
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 80,
            (Math.random() - 0.5) * 80,
            (Math.random() - 0.5) * 80,
          ]}
        >
          <sphereGeometry args={[0.015, 6, 6]} />
          <meshBasicMaterial 
            color="#ffffff" 
            transparent 
            opacity={Math.random() * 0.3 + 0.1}
          />
        </mesh>
      ))}

      {/* Nebulosa de fondo mejorada */}
      <mesh position={[0, 0, -50]}>
        <planeGeometry args={[200, 200]} />
        <meshBasicMaterial 
          color="#4A90E2" 
          transparent 
          opacity={0.05}
        />
      </mesh>
    </>
  );
};

export default UniverseScene;