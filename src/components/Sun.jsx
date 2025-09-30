import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';

const Sun = ({ position = [0, 0, -50] }) => {
  const sunRef = useRef();

  // Crear textura procedural para el sol
  const sunTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // Gradiente radial del sol - más brillante
    const gradient = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
    gradient.addColorStop(0, '#FFFF80'); // Amarillo más brillante en el centro
    gradient.addColorStop(0.7, '#FFB000'); // Naranja más brillante
    gradient.addColorStop(1, '#FF6500'); // Rojo-naranja más brillante en los bordes
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    
    // Agregar textura de superficie solar - más brillante
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = `rgba(255, 200, 100, ${Math.random() * 0.4 + 0.2})`;
      ctx.beginPath();
      ctx.arc(
        Math.random() * 512, 
        Math.random() * 512, 
        Math.random() * 25 + 8, 
        0, 
        Math.PI * 2
      );
      ctx.fill();
    }
    
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.002; // Rotación lenta
    }
  });

  return (
    <group position={position}>
      {/* Sol principal */}
      <mesh ref={sunRef}>
        <Sphere args={[8, 32, 32]}>
          <meshBasicMaterial 
            map={sunTexture}
          />
        </Sphere>
      </mesh>

      {/* Corona solar estática */}
      <mesh>
        <Sphere args={[10, 32, 32]}>
          <meshBasicMaterial 
            color="#FFD700"
            transparent
            opacity={0.4}
          />
        </Sphere>
      </mesh>

      {/* Llamaradas solares estáticas */}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const flareDistance = 12;
        return (
          <mesh 
            key={i}
            position={[
              Math.cos(angle) * flareDistance,
              Math.sin(angle) * flareDistance * 0.5,
              0
            ]}
          >
            <Sphere args={[1.2, 16, 16]}>
              <meshBasicMaterial 
                color="#FF4500"
                transparent
                opacity={0.2}
              />
            </Sphere>
          </mesh>
        );
      })}

      {/* Efecto de resplandor estático */}
      <mesh>
        <Sphere args={[15, 16, 16]}>
          <meshBasicMaterial 
            color="#FFD700"
            transparent
            opacity={0.08}
          />
        </Sphere>
      </mesh>
    </group>
  );
};

export default Sun;
