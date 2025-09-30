import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

const AsteroidField = ({ count = 50, radius = 100 }) => {
  const asteroidRefs = useRef([]);

  // Generar posiciones aleatorias de asteroides
  const asteroids = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * radius * 2,
        (Math.random() - 0.5) * radius,
        (Math.random() - 0.5) * radius * 2
      ],
      size: Math.random() * 0.5 + 0.2,
      rotationSpeed: Math.random() * 0.02 + 0.005,
      color: `hsl(${Math.random() * 60 + 20}, 50%, ${Math.random() * 30 + 20}%)`
    }));
  }, [count, radius]);

  useFrame(() => {
    asteroidRefs.current.forEach((ref, i) => {
      if (ref) {
        ref.rotation.x += asteroids[i].rotationSpeed;
        ref.rotation.y += asteroids[i].rotationSpeed * 0.7;
        ref.rotation.z += asteroids[i].rotationSpeed * 0.3;
      }
    });
  });

  return (
    <group>
      {asteroids.map((asteroid, i) => (
        <mesh
          key={i}
          ref={(el) => asteroidRefs.current[i] = el}
          position={asteroid.position}
        >
          <Sphere args={[asteroid.size, 8, 8]}>
            <meshStandardMaterial 
              color={asteroid.color}
              emissive={asteroid.color}
              emissiveIntensity={0.05}
              roughness={0.9}
              metalness={0.1}
            />
          </Sphere>
        </mesh>
      ))}
    </group>
  );
};

export default AsteroidField;

