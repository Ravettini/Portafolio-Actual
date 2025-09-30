import { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import useSpaceAudio from './useSpaceAudio';
import * as THREE from 'three';

export const useSpaceNavigation = (planets = []) => {
  const [spaceshipPosition, setSpaceshipPosition] = useState([0, 0, -8]);
  // Hacer que la nave spawnee apuntando hacia el primer planeta (Inicio)
  // Calcular la rotación inicial para apuntar hacia [0, 0, -15]
  const initialRotation = useMemo(() => {
    const targetPosition = [0, 0, -15]; // Posición del planeta Inicio
    const direction = new THREE.Vector3(
      targetPosition[0] - 0,
      targetPosition[1] - 0, 
      targetPosition[2] + 8
    ).normalize();
    
    // Calcular yaw (rotación horizontal) para apuntar hacia el planeta
    const yaw = Math.atan2(direction.x, direction.z);
    
    return [0, yaw, 0]; // [pitch, yaw, roll]
  }, []);
  
  const [spaceshipRotation, setSpaceshipRotation] = useState(initialRotation);
  const [velocity, setVelocity] = useState([0, 0, 0]);
  const [maxSpeed] = useState(0.15);
  const [acceleration] = useState(0.008);
  const [friction] = useState(0.95);
  const [controlsEnabled, setControlsEnabled] = useState(true);
  
  // Hook de audio
  const { updateEngineSound, playClickSound, playHoverSound } = useSpaceAudio();
  
  // Función de colisión local
  const checkCollision = useMemo(() => {
    return (spaceshipPos, velocity) => {
      if (!planets || !Array.isArray(planets) || planets.length === 0) return null;
      
      const spaceshipPosition = new THREE.Vector3(...spaceshipPos);
      const spaceshipRadius = 1.5; // Radio de colisión de la nave
      
      let collisionDetected = false;
      let collisionResponse = { bounce: false, stop: false, planetName: null, planetIndex: null };

      for (let i = 0; i < planets.length; i++) {
        const planet = planets[i];
        const planetPos = new THREE.Vector3(...planet.position);
        const planetRadius = planet.radius;
        
        // Calcular distancia entre la nave y el planeta
        const distance = spaceshipPosition.distanceTo(planetPos);
        const minDistance = spaceshipRadius + planetRadius;
        
        if (distance < minDistance) {
          collisionDetected = true;
          
          // Calcular vector de separación
          const separationVector = spaceshipPosition.clone().sub(planetPos);
          separationVector.normalize();
          
          // Calcular la posición correcta (en la superficie del planeta)
          const correctedPosition = planetPos.clone().add(
            separationVector.multiplyScalar(minDistance)
          );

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
              newPosition: [correctedPosition.x, correctedPosition.y, correctedPosition.z],
              planetName: planet.label,
              planetIndex: i
            };
          } else {
            // La nave está en el planeta pero no se mueve hacia él
            collisionResponse = {
              stop: true,
              newVelocity: [0, 0, 0],
              newPosition: [correctedPosition.x, correctedPosition.y, correctedPosition.z],
              planetName: planet.label,
              planetIndex: i
            };
          }
          
          break; // Solo manejar una colisión a la vez
        }
      }

      return collisionDetected ? collisionResponse : null;
    };
  }, [planets]);
  
  const keysRef = useRef({});
  const mouseRef = useRef({ x: 0, y: 0, deltaX: 0, deltaY: 0 });
  const mouseButtonsRef = useRef({ left: false, right: false });
  const spaceshipGroupRef = useRef();

  // Detectar teclas presionadas
  useEffect(() => {
    const handleKeyDown = (event) => {
      keysRef.current[event.code] = true;
      
      // Toggle controles con ESC
      if (event.code === 'Escape') {
        setControlsEnabled(prev => !prev);
        // También salir del modo de bloqueo del cursor
        if (document.pointerLockElement || document.mozPointerLockElement || document.webkitPointerLockElement) {
          document.exitPointerLock();
        }
      }
      
      // Reset posición con r
      if (event.code === 'KeyR') {
        setSpaceshipPosition([0, 0, 8]);
        setSpaceshipRotation(initialRotation);
        setVelocity([0, 0, 0]);
      }
      
      // Interacción con planetas con Enter
      if (event.code === 'Enter' && !event.repeat) {
        // Emitir evento personalizado para que la escena lo maneje
        window.dispatchEvent(new CustomEvent('planetInteraction'));
      }
    };

    const handleKeyUp = (event) => {
      keysRef.current[event.code] = false;
    };

    const handleMouseMove = (event) => {
      if (!controlsEnabled) return;
      
      // Calcular movimiento relativo del mouse
      const deltaX = event.movementX || event.mozMovementX || event.webkitMovementX || 0;
      const deltaY = event.movementY || event.mozMovementY || event.webkitMovementY || 0;
      
      mouseRef.current.deltaX = deltaX;
      mouseRef.current.deltaY = deltaY;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousemove', handleMouseMove);
    
    // Detectar botones del mouse y capturar cursor
    const handleMouseDown = (event) => {
      if (event.button === 0) mouseButtonsRef.current.left = true;   // Botón izquierdo
      if (event.button === 2) mouseButtonsRef.current.right = true;  // Botón derecho
      
      // Capturar el cursor con click izquierdo o cuando se presionan ambos botones
      if (controlsEnabled && (event.button === 0 || (mouseButtonsRef.current.left && mouseButtonsRef.current.right))) {
        document.body.requestPointerLock();
      }
    };

    const handleMouseUp = (event) => {
      if (event.button === 0) mouseButtonsRef.current.left = false;  // Botón izquierdo
      if (event.button === 2) mouseButtonsRef.current.right = false; // Botón derecho
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [controlsEnabled]);

  // Lógica de movimiento en cada frame
  useFrame((state, delta) => {
    if (!controlsEnabled) return;

    const keys = keysRef.current;
    const mouse = mouseRef.current;
    const currentPos = spaceshipPosition;
    const currentVel = velocity;

    // Calcular nueva velocidad
    let newVelocity = [...currentVel];

    // Movimiento inputs (WASD para movimiento)
    const forwardInput = (keys['KeyS'] ? 1 : 0) - (keys['KeyW'] ? 1 : 0);
    const lateralInput = (keys['KeyA'] ? 1 : 0) - (keys['KeyD'] ? 1 : 0);
    const verticalInput = (keys['Space'] ? 1 : 0) - (keys['ShiftLeft'] ? 1 : 0);

    // Velocidades
    const forwardSpeed = forwardInput * acceleration;
    const lateralSpeed = lateralInput * acceleration * 0.7;
    const verticalSpeed = verticalInput * acceleration * 0.7;

    // Calcular dirección basada en la rotación de la nave
    const yaw = spaceshipRotation[1]; // rotación horizontal
    const pitch = spaceshipRotation[0]; // rotación vertical

    // Movimiento hacia adelante/atrás en dirección de mirada (W/S ahora también controlan altura)
    newVelocity[0] += -Math.sin(yaw) * forwardSpeed;
    newVelocity[2] += -Math.cos(yaw) * forwardSpeed;
    
    // W/S también controlan movimiento vertical cuando la nave está inclinada
    newVelocity[1] += -Math.sin(pitch) * forwardSpeed * 0.8;

    // Movimiento lateral izquierda/derecha
    newVelocity[0] += Math.cos(yaw) * lateralSpeed;
    newVelocity[2] += -Math.sin(yaw) * lateralSpeed;

    // Movimiento vertical directo (Space/Shift)
    newVelocity[1] += verticalSpeed;

    // Control de rotación de la nave con el mouse
    let newRotation = [...spaceshipRotation];
    
    // Rotar la nave cuando el cursor está bloqueado (sin necesidad de botones)
    const isPointerLocked = document.pointerLockElement || document.mozPointerLockElement || document.webkitPointerLockElement;
    const bothMouseButtonsPressed = mouseButtonsRef.current.left && mouseButtonsRef.current.right;
    
    if (controlsEnabled && (mouse.deltaX !== 0 || mouse.deltaY !== 0) && isPointerLocked && !bothMouseButtonsPressed) {
      const mouseSensitivity = 0.002; // Igual a la sensibilidad de la cámara
      
      // El mouse controla la rotación de la nave
      newRotation[0] += -mouse.deltaY * mouseSensitivity; // Pitch (arriba/abajo)
      newRotation[1] += -mouse.deltaX * mouseSensitivity; // Yaw (izquierda/derecha)
      
      // Limitar rotación vertical para evitar que se invierta
      newRotation[0] = Math.max(-Math.PI/3, Math.min(Math.PI/3, newRotation[0]));
    }
    
    // Auto-nivelación: mantener la nave nivelada (roll = 0)
    // Esto evita que la nave se quede torcida
    const autoLevelSpeed = 0.05;
    newRotation[2] = THREE.MathUtils.lerp(newRotation[2], 0, autoLevelSpeed);
    
    // Reset del movimiento del mouse para el siguiente frame
    mouseRef.current.deltaX = 0;
    mouseRef.current.deltaY = 0;

    // Aplicar fricción
    newVelocity[0] *= friction;
    newVelocity[1] *= friction;
    newVelocity[2] *= friction;

    // Limitar velocidad máxima
    const speed = Math.sqrt(newVelocity[0]**2 + newVelocity[1]**2 + newVelocity[2]**2);
    if (speed > maxSpeed) {
      const factor = maxSpeed / speed;
      newVelocity[0] *= factor;
      newVelocity[1] *= factor;
      newVelocity[2] *= factor;
    }

    // Calcular nueva posición
    let finalPosition = [
      currentPos[0] + newVelocity[0],
      currentPos[1] + newVelocity[1],
      currentPos[2] + newVelocity[2]
    ];

    let finalVelocity = newVelocity;

    // Verificar colisiones con planetas
    const collision = checkCollision(finalPosition, newVelocity);
    if (collision) {
      if (collision.bounce) {
        finalVelocity = collision.newVelocity;
        finalPosition = collision.newPosition;
      } else if (collision.stop) {
        finalVelocity = [0, 0, 0];
        finalPosition = collision.newPosition;
      }
    }

    // Actualizar sonido del motor basado en velocidad
    updateEngineSound(finalVelocity);

    // Actualizar estados
    setVelocity(finalVelocity);
    setSpaceshipPosition(finalPosition);
    setSpaceshipRotation(newRotation);
  });

  return {
    spaceshipPosition,
    spaceshipRotation,
    velocity,
    controlsEnabled,
    setControlsEnabled,
    mouseDelta: mouseRef.current,
    mouseButtons: mouseButtonsRef.current,
    playClickSound,
    playHoverSound
  };
};
