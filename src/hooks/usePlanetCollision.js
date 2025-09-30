import { useRef, useCallback, useMemo } from 'react';
import * as THREE from 'three';

export const usePlanetCollision = (spaceshipPosition, planets) => {
  const lastValidPosition = useRef([0, 0, 8]);

  // Detectar colisiones y proximidad
  const collisionInfo = useMemo(() => {
    if (!spaceshipPosition || !planets || !Array.isArray(planets) || planets.length === 0) return null;

    const spaceshipPos = new THREE.Vector3(...spaceshipPosition);
    const spaceshipRadius = 1.5; // Radio de colisión de la nave
    
    let closestPlanet = null;
    let closestDistance = Infinity;
    let isColliding = false;

    for (let i = 0; i < planets.length; i++) {
      const planet = planets[i];
      const planetPos = new THREE.Vector3(...planet.position);
      const planetRadius = planet.radius;
      
      // Calcular distancia entre la nave y el planeta
      const distance = spaceshipPos.distanceTo(planetPos);
      const minDistance = spaceshipRadius + planetRadius;
      const interactionDistance = planetRadius * 4; // Radio de interacción
      
      // Verificar si hay colisión
      if (distance < minDistance) {
        isColliding = true;
        closestPlanet = {
          planetIndex: i,
          planetName: planet.label,
          planetType: planet.planetType,
          distance: distance,
          interactionRadius: planetRadius
        };
        break; // Solo manejar una colisión a la vez
      }
      
      // Verificar proximidad para interacción
      if (distance < interactionDistance && distance < closestDistance) {
        closestDistance = distance;
        closestPlanet = {
          planetIndex: i,
          planetName: planet.label,
          planetType: planet.planetType,
          distance: distance,
          interactionRadius: planetRadius
        };
      }
    }

    return closestPlanet;
  }, [spaceshipPosition, planets]);

  const isColliding = useMemo(() => {
    if (!collisionInfo || !planets || !Array.isArray(planets) || collisionInfo.planetIndex >= planets.length) return false;
    
    const spaceshipPos = new THREE.Vector3(...spaceshipPosition);
    const planet = planets[collisionInfo.planetIndex];
    if (!planet || !planet.position) return false;
    
    const planetPos = new THREE.Vector3(...planet.position);
    const distance = spaceshipPos.distanceTo(planetPos);
    const minDistance = 1.5 + planet.radius; // Radio de la nave + radio del planeta
    
    return distance < minDistance;
  }, [collisionInfo, spaceshipPosition, planets]);

  const activeSection = useMemo(() => {
    return collisionInfo ? collisionInfo.planetIndex : null;
  }, [collisionInfo]);

  const checkCollision = useCallback((spaceshipPosition, velocity) => {
    if (!planets || !Array.isArray(planets) || planets.length === 0) return null;
    
    const spaceshipPos = new THREE.Vector3(...spaceshipPosition);
    const spaceshipRadius = 1.5; // Radio de colisión de la nave
    
    let collisionDetected = false;
    let collisionResponse = { bounce: false, stop: false, planetName: null, planetIndex: null };

    for (let i = 0; i < planets.length; i++) {
      const planet = planets[i];
      const planetPos = new THREE.Vector3(...planet.position);
      const planetRadius = planet.radius;
      
      // Calcular distancia entre la nave y el planeta
      const distance = spaceshipPos.distanceTo(planetPos);
      const minDistance = spaceshipRadius + planetRadius;
      
      if (distance < minDistance) {
        collisionDetected = true;
        
        // Calcular vector de separación
        const separationVector = spaceshipPos.clone().sub(planetPos);
        separationVector.normalize();
        
        // Calcular la posición correcta (en la superficie del planeta)
        const correctedPosition = planetPos.clone().add(
          separationVector.multiplyScalar(minDistance)
        );
        
        // Actualizar la última posición válida
        lastValidPosition.current = [
          correctedPosition.x,
          correctedPosition.y,
          correctedPosition.z
        ];

        // Calcular respuesta de colisión
        const velocityVector = new THREE.Vector3(...velocity);
        const dotProduct = velocityVector.dot(separationVector);
        
        if (dotProduct < 0) {
          // La nave se está moviendo hacia el planeta
          // Rebote suave: reflejar la velocidad
          const reflectedVelocity = velocityVector.sub(
            separationVector.multiplyScalar(2 * dotProduct)
          );
          
          // Reducir la velocidad del rebote
          reflectedVelocity.multiplyScalar(0.3);
          
          collisionResponse = {
            bounce: true,
            newVelocity: [reflectedVelocity.x, reflectedVelocity.y, reflectedVelocity.z],
            newPosition: lastValidPosition.current,
            planetName: planet.label,
            planetIndex: i
          };
        } else {
          // La nave está en el planeta pero no se mueve hacia él
          collisionResponse = {
            stop: true,
            newVelocity: [0, 0, 0],
            newPosition: lastValidPosition.current,
            planetName: planet.label,
            planetIndex: i
          };
        }
        
        break; // Solo manejar una colisión a la vez
      }
    }

    return collisionDetected ? collisionResponse : null;
  }, [planets]);

  const getLastValidPosition = useCallback(() => {
    return lastValidPosition.current;
  }, []);

  return {
    collisionInfo,
    activeSection,
    isColliding,
    checkCollision,
    getLastValidPosition
  };
};