import { useRef, useEffect } from 'react';

const useSpaceAudio = () => {
  const audioContextRef = useRef(null);
  const engineSoundRef = useRef(null);
  const isMovingRef = useRef(false);
  const lastVelocityRef = useRef([0, 0, 0]);

  // Inicializar AudioContext
  useEffect(() => {
    const initAudio = async () => {
      try {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
        
        // Crear sonido de motor espacial
        createEngineSound();
      } catch (error) {
        console.log('Audio no disponible:', error);
      }
    };

    initAudio();

    return () => {
      if (engineSoundRef.current) {
        engineSoundRef.current.stop();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const createEngineSound = () => {
    if (!audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    const filterNode = audioContextRef.current.createBiquadFilter();

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(80, audioContextRef.current.currentTime);
    
    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(200, audioContextRef.current.currentTime);
    filterNode.Q.setValueAtTime(1, audioContextRef.current.currentTime);
    
    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);

    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.start();
    engineSoundRef.current = { oscillator, gainNode, filterNode };
  };

  const updateEngineSound = (velocity) => {
    if (!engineSoundRef.current || !audioContextRef.current) return;

    const speed = Math.sqrt(velocity[0] ** 2 + velocity[1] ** 2 + velocity[2] ** 2);
    const isMoving = speed > 0.01;

    // Si cambió el estado de movimiento
    if (isMoving !== isMovingRef.current) {
      isMovingRef.current = isMoving;
      
      if (isMoving) {
        // Activar sonido gradualmente
        engineSoundRef.current.gainNode.gain.exponentialRampToValueAtTime(
          0.1, 
          audioContextRef.current.currentTime + 0.1
        );
      } else {
        // Desactivar sonido gradualmente
        engineSoundRef.current.gainNode.gain.exponentialRampToValueAtTime(
          0.001, 
          audioContextRef.current.currentTime + 0.5
        );
      }
    }

    if (isMoving) {
      // Variar frecuencia y filtro basado en velocidad
      const frequency = 80 + (speed * 100);
      const filterFreq = 200 + (speed * 300);
      const volume = Math.min(0.2, speed * 2);

      engineSoundRef.current.oscillator.frequency.exponentialRampToValueAtTime(
        frequency, 
        audioContextRef.current.currentTime + 0.1
      );
      
      engineSoundRef.current.filterNode.frequency.exponentialRampToValueAtTime(
        filterFreq, 
        audioContextRef.current.currentTime + 0.1
      );
      
      engineSoundRef.current.gainNode.gain.exponentialRampToValueAtTime(
        volume, 
        audioContextRef.current.currentTime + 0.1
      );
    }

    lastVelocityRef.current = velocity;
  };

  const playClickSound = () => {
    if (!audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioContextRef.current.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContextRef.current.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.3, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.1);

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.1);
  };

  const playHoverSound = () => {
    if (!audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, audioContextRef.current.currentTime);

    gainNode.gain.setValueAtTime(0.1, audioContextRef.current.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContextRef.current.currentTime + 0.05);

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.start();
    oscillator.stop(audioContextRef.current.currentTime + 0.05);
  };

  return {
    updateEngineSound,
    playClickSound,
    playHoverSound
  };
};

export default useSpaceAudio;

