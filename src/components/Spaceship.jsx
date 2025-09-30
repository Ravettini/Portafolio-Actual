import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
// Usar framer-motion normal para componentes 3D

const Spaceship = ({ position, rotation = [0, 0, 0], velocity = [0, 0, 0] }) => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      // Animación basada en velocidad
      const speed = Math.sqrt(velocity[0]**2 + velocity[1]**2 + velocity[2]**2);
      
      if (speed < 0.01) {
        // Animación idle cuando está parada
        groupRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.1;
      } else {
        // Vibración más pronunciada cuando se mueve
        const intensity = Math.min(speed * 3, 0.4);
        groupRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 5) * intensity;
      }

      // Efecto de inclinación basado en movimiento lateral
      groupRef.current.rotation.z = -velocity[0] * 0.8;
      
      // Actualizar propulsores basado en velocidad
      const propulsorIntensity = Math.min(speed * 4, 1);
      const propulsorLength = Math.min(speed * 10, 3);
      
      // Actualizar efectos de propulsión
      groupRef.current.children.forEach((child, index) => {
        if (child.userData.isPropulsor) {
          child.scale.z = propulsorLength;
          child.material.opacity = propulsorIntensity * 0.8;
        }
      });
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={[1, 1, 1]}
    >
      {/* Cuerpo principal de la nave */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 0.3, 2]} />
        <meshStandardMaterial 
          color="#4A90E2"
          metalness={0.8}
          roughness={0.2}
          emissive="#1E40AF"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Cabina */}
      <mesh position={[0, 0.2, 0.3]}>
        <boxGeometry args={[0.6, 0.2, 0.4]} />
        <meshStandardMaterial 
          color="#60A5FA"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Alas */}
      <mesh position={[-0.6, 0, 0]}>
        <boxGeometry args={[0.3, 0.1, 1.5]} />
        <meshStandardMaterial 
          color="#3B82F6"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0.6, 0, 0]}>
        <boxGeometry args={[0.3, 0.1, 1.5]} />
        <meshStandardMaterial 
          color="#3B82F6"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Motor izquierdo */}
      <mesh position={[-0.4, 0, -0.8]}>
        <cylinderGeometry args={[0.1, 0.15, 0.4]} />
        <meshStandardMaterial 
          color="#EF4444"
          emissive="#DC2626"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Motor derecho */}
      <mesh position={[0.4, 0, -0.8]}>
        <cylinderGeometry args={[0.1, 0.15, 0.4]} />
        <meshStandardMaterial 
          color="#EF4444"
          emissive="#DC2626"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Efecto de propulsión */}
      <mesh position={[-0.4, 0, -1.2]} userData={{ isPropulsor: true }}>
        <coneGeometry args={[0.15, 0.3]} />
        <meshBasicMaterial 
          color="#F97316"
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh position={[0.4, 0, -1.2]} userData={{ isPropulsor: true }}>
        <coneGeometry args={[0.15, 0.3]} />
        <meshBasicMaterial 
          color="#F97316"
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Antenas */}
      <mesh position={[0, 0.3, 0.8]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3]} />
        <meshStandardMaterial color="#E5E7EB" />
      </mesh>
      <mesh position={[0, 0.5, 0.8]}>
        <sphereGeometry args={[0.05]} />
        <meshStandardMaterial 
          color="#10B981"
          emissive="#059669"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
};

export default Spaceship;
