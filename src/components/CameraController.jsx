import { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const CameraController = ({ spaceshipPosition, spaceshipRotation, mouseDelta, velocity, mouseButtons }) => {
  const { camera } = useThree();
  const [cameraRoll, setCameraRoll] = useState(0); // Inclinación lateral
  const [freeCameraRotation, setFreeCameraRotation] = useState({ x: 0, y: 0 }); // Rotación libre de la cámara

  useFrame(() => {
    if (!camera || !spaceshipPosition) return;

    // Verificar si ambos botones del mouse están presionados para cámara libre
    const bothMouseButtonsPressed = mouseButtons && mouseButtons.left && mouseButtons.right;

    // Cámara libre cuando ambos botones están presionados
    if (bothMouseButtonsPressed && mouseDelta && (mouseDelta.deltaX !== 0 || mouseDelta.deltaY !== 0)) {
      const freeCameraSensitivity = 0.005;
      setFreeCameraRotation(prev => ({
        x: prev.x - mouseDelta.deltaY * freeCameraSensitivity,
        y: prev.y - mouseDelta.deltaX * freeCameraSensitivity
      }));
    }

    // Calcular inclinación lateral basada en el movimiento (como en GTA)
    // Solo si no estamos en modo cámara libre
    if (velocity && !bothMouseButtonsPressed) {
      const lateralMovement = velocity[0]; // Movimiento horizontal
      const forwardMovement = velocity[2]; // Movimiento hacia adelante/atrás
      const speed = Math.sqrt(lateralMovement ** 2 + forwardMovement ** 2);
      
      // Solo inclinar si hay movimiento significativo
      if (speed > 0.01) {
        const targetRoll = -lateralMovement * 0.3; // Inclinación proporcional al movimiento lateral
        setCameraRoll(prev => THREE.MathUtils.lerp(prev, targetRoll, 0.1));
      } else {
        setCameraRoll(prev => THREE.MathUtils.lerp(prev, 0, 0.05));
      }
    } else if (bothMouseButtonsPressed) {
      // Resetear roll en modo cámara libre
      setCameraRoll(prev => THREE.MathUtils.lerp(prev, 0, 0.1));
    }

    if (bothMouseButtonsPressed) {
      // Modo cámara libre
      // Mantener la posición actual de la cámara y solo rotar
      camera.rotation.x = freeCameraRotation.x;
      camera.rotation.y = freeCameraRotation.y;
      camera.rotation.z = 0; // Sin roll en modo libre
    } else {
      // Modo cámara normal (siguiendo la nave)
      const cameraDistance = 8;
      const cameraHeight = 3;
      
      // Calcular posición de la cámara detrás de la nave
      // La cámara sigue la rotación de la nave (horizontal Y vertical)
      const yaw = spaceshipRotation[1];   // rotación horizontal
      const pitch = spaceshipRotation[0]; // rotación vertical
      
      // Aplicar la misma lógica que el movimiento horizontal pero para la cámara
      const cameraOffset = new THREE.Vector3(
        -Math.sin(yaw) * cameraDistance,
        cameraHeight,
        -Math.cos(yaw) * cameraDistance
      );

      const cameraPosition = new THREE.Vector3(
        spaceshipPosition[0] + cameraOffset.x,
        spaceshipPosition[1] + cameraOffset.y,
        spaceshipPosition[2] + cameraOffset.z
      );

      // Posición directa de la cámara sin interpolación para evitar titilado
      camera.position.copy(cameraPosition);

      // Hacer que la cámara mire hacia donde apunta la nave (siguiendo la rotación vertical INVERTIDA)
      const lookAtPosition = new THREE.Vector3(
        spaceshipPosition[0] + Math.sin(yaw) * 10,
        spaceshipPosition[1] + Math.sin(pitch) * 10, // Invertido: + en lugar de -
        spaceshipPosition[2] + Math.cos(yaw) * 10
      );
      camera.lookAt(lookAtPosition);

      // Aplicar inclinación lateral a la cámara (roll) con suavizado
      camera.rotation.z = THREE.MathUtils.lerp(camera.rotation.z, cameraRoll, 0.1);
    }
  });

  return null;
};

export default CameraController;
