import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Text, useTexture } from '@react-three/drei';
import * as THREE from 'three';

const Planet = ({ 
  position, 
  radius = 1, 
  planetType = 'earth', // Type of planet: earth, mars, jupiter, saturn, mercury
  rotationSpeed = 0.01,
  label,
  onClick,
  isActive = false,
  hasMoons = false,
  moonCount = 0,
  onPlaySound,
  spaceshipPosition = [0, 0, 0] // Posición de la nave para detectar proximidad
}) => {
  const meshRef = useRef();
  const moonRefs = useRef([]);
  const [isNearby, setIsNearby] = useState(false);
  const [showInteraction, setShowInteraction] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Por ahora usaremos solo texturas procedurales para evitar problemas de carga
  // En el futuro se pueden agregar URLs de texturas reales que funcionen
  const planetTextureUrls = useMemo(() => ({
    earth: [], // Usar procedural
    mars: [], // Usar procedural
    jupiter: [], // Usar procedural
    saturn: [], // Usar procedural
    mercury: [] // Usar procedural
  }), []);

  // Configuraciones de planetas realistas
  const planetConfigs = useMemo(() => ({
    earth: {
      color: '#ffffff',
      emissive: '#001122',
      roughness: 0.8,
      metalness: 0.1,
    },
    mars: {
      color: '#ffffff',
      emissive: '#220011',
      roughness: 0.9,
      metalness: 0.05,
    },
    jupiter: {
      color: '#ffffff',
      emissive: '#221100',
      roughness: 0.7,
      metalness: 0.2,
    },
    saturn: {
      color: '#ffffff',
      emissive: '#221111',
      roughness: 0.6,
      metalness: 0.3,
    },
    mercury: {
      color: '#ffffff',
      emissive: '#111111',
      roughness: 0.9,
      metalness: 0.1,
    },
  }), []);

  const config = planetConfigs[planetType] || planetConfigs.earth;
  const textureUrls = planetTextureUrls[planetType] || planetTextureUrls.earth;

  // Usar solo texturas procedurales por ahora para evitar problemas de carga
  const useProceduralTextures = true;

  // Crear textura procedural como fallback
  const proceduralTexture = useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) {
        console.warn('No se pudo obtener el contexto 2D del canvas');
        return null;
      }
      
      // Base color según el tipo de planeta
      let baseColor = config.color;
      
      if (planetType === 'earth') {
        // Tierra: azul con continentes verdes
        ctx.fillStyle = '#4169E1'; // Azul océano
        ctx.fillRect(0, 0, 512, 512);
        
        // Continentes
        ctx.fillStyle = '#228B22';
        ctx.beginPath();
        ctx.ellipse(150, 200, 80, 60, 0.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(350, 150, 100, 70, -0.3, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(250, 350, 90, 50, 0.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (planetType === 'mars') {
        // Marte: rojo con tormentas de polvo
        ctx.fillStyle = '#CD5C5C';
        ctx.fillRect(0, 0, 512, 512);
        
        // Tormentas de polvo
        ctx.fillStyle = '#B22222';
        ctx.beginPath();
        ctx.ellipse(256, 256, 200, 150, 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (planetType === 'jupiter') {
        // Júpiter: bandas naranjas y blancas
        for (let i = 0; i < 10; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#FF8C00' : '#F4A460';
          ctx.fillRect(0, i * 51, 512, 51);
        }
        
        // Gran Mancha Roja
        ctx.fillStyle = '#DC143C';
        ctx.beginPath();
        ctx.ellipse(200, 200, 60, 30, -0.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (planetType === 'saturn') {
        // Saturno: amarillo dorado
        ctx.fillStyle = '#DAA520';
        ctx.fillRect(0, 0, 512, 512);
        
        // Bandas sutiles
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#DAA520' : '#B8860B';
          ctx.fillRect(0, i * 64, 512, 32);
        }
      } else if (planetType === 'mercury') {
        // Mercurio: gris con cráteres
        ctx.fillStyle = '#A9A9A9';
        ctx.fillRect(0, 0, 512, 512);
        
        // Cráteres
        for (let i = 0; i < 20; i++) {
          ctx.fillStyle = '#696969';
          ctx.beginPath();
          ctx.arc(
            Math.random() * 512, 
            Math.random() * 512, 
            Math.random() * 20 + 5, 
            0, 
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;
      return texture;
    } catch (error) {
      console.error('Error creando textura procedural:', error);
      return null;
    }
  }, [planetType, config.color]);

  // Obtener texturas específicas según el tipo de planeta
  const getPlanetTextures = () => {
    // Por ahora usar siempre texturas procedurales
    if (proceduralTexture) {
      return {
        map: proceduralTexture
      };
    }
    // Fallback si no se puede crear la textura
    return {};
  };

  const planetTextures = getPlanetTextures();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
    
    // Detectar proximidad de la nave
    const planetPos = new THREE.Vector3(...position);
    const shipPos = new THREE.Vector3(...spaceshipPosition);
    const distance = planetPos.distanceTo(shipPos);
    const interactionDistance = radius * 6; // Aumentar el radio de interacción para mejor cobertura
    
    const nearby = distance < interactionDistance;
    if (nearby !== isNearby) {
      setIsNearby(nearby);
    }
    
    // Mostrar interacción si está cerca, está siendo hovered, o no está activo
    const shouldShowInteraction = (nearby || isHovered) && !isActive;
    if (shouldShowInteraction !== showInteraction) {
      setShowInteraction(shouldShowInteraction);
    }
    
    // Debug para todos los planetas
    if (nearby) {
      console.log(`${label} - nearby: ${nearby}, isActive: ${isActive}, showInteraction: ${shouldShowInteraction}, distance: ${distance.toFixed(2)}, interactionDistance: ${interactionDistance.toFixed(2)}`);
    }
    
    // Animar lunas si existen
    if (hasMoons && moonRefs.current.length > 0) {
      moonRefs.current.forEach((moonRef, index) => {
        if (moonRef) {
          const time = state.clock.getElapsedTime();
          const angle = (time * 0.5) + (index * (Math.PI * 2) / moonCount);
          const distance = radius * 2.5;
          moonRef.position.x = Math.cos(angle) * distance;
          moonRef.position.z = Math.sin(angle) * distance;
        }
      });
    }
  });

  const handleClick = () => {
    if (onPlaySound) {
      onPlaySound();
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <group position={position}>
      {/* Planeta principal */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerEnter={() => {
          setIsHovered(true);
          if (onPlaySound) {
            onPlaySound();
          }
        }}
        onPointerLeave={() => {
          setIsHovered(false);
        }}
        scale={isActive ? 1.2 : (isNearby || isHovered ? 1.1 : 1)}
      >
        <Sphere args={[radius, 64, 64]}>
          <meshStandardMaterial 
            {...planetTextures}
            color={config.color}
            emissive={config.emissive}
            emissiveIntensity={isActive ? 0.6 : (isNearby || isHovered ? 0.5 : 0.3)}
            roughness={config.roughness}
            metalness={config.metalness}
          />
        </Sphere>
      </mesh>

      {/* Anillos para Saturno */}
      {planetType === 'saturn' && (
        <group>
          {/* Anillo principal */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 1.2, radius * 2.5, 64]} />
            <meshBasicMaterial color="#FFD700" emissive="#FFA500" emissiveIntensity={0.4} transparent opacity={0.9} side={THREE.DoubleSide} />
          </mesh>
          {/* Anillo interno */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 1.1, radius * 1.3, 32]} />
            <meshBasicMaterial color="#B8860B" emissive="#DAA520" emissiveIntensity={0.3} transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
          {/* Anillo externo */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 2.5, radius * 3.0, 32]} />
            <meshBasicMaterial color="#DAA520" emissive="#FFD700" emissiveIntensity={0.2} transparent opacity={0.5} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* Anillo orbital para lunas */}
      {hasMoons && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius * 2.5, 0.02, 8, 100]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
        </mesh>
      )}

      {/* Lunas */}
      {hasMoons && Array.from({ length: moonCount }).map((_, index) => (
        <mesh
          key={index}
          ref={(el) => moonRefs.current[index] = el}
          position={[radius * 2.5, 0, 0]}
        >
          <Sphere args={[radius * 0.3, 16, 16]}>
            <meshStandardMaterial 
              color="#E2E8F0"
              roughness={0.8}
              metalness={0.1}
            />
          </Sphere>
        </mesh>
      ))}


      {/* Indicador de proximidad - solo cuando está cerca */}
      {showInteraction && (
        <>
          {/* Anillo de proximidad */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius * 1.8, 0.05, 8, 100]} />
            <meshBasicMaterial color="#00ff00" transparent opacity={0.6} />
          </mesh>
        </>
      )}

      {/* Efecto de resplandor permanente para todos los planetas */}
      <mesh position={[0, 0, 0]}>
        <Sphere args={[radius * 1.3, 16, 16]}>
          <meshBasicMaterial 
            color={config.color}
            transparent
            opacity={isActive ? 0.2 : (isNearby || isHovered ? 0.15 : 0.08)}
          />
        </Sphere>
      </mesh>

      {/* Efecto de resplandor adicional cuando está activo */}
      {isActive && (
        <mesh position={[0, 0, 0]}>
          <Sphere args={[radius * 1.8, 16, 16]}>
            <meshBasicMaterial 
              color={config.color}
              transparent
              opacity={0.05}
            />
          </Sphere>
        </mesh>
      )}
    </group>
  );
};

export default Planet;
