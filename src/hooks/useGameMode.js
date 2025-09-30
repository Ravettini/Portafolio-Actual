import { useState } from 'react';

export const useGameMode = () => {
  const [gameMode, setGameMode] = useState(false); // false = modo web tradicional, true = modo nave espacial
  const [showContent, setShowContent] = useState(true); // Para mostrar/ocultar secciones cuando se está en modo juego

  const switchToGameMode = () => {
    setGameMode(true);
    setShowContent(false); // Ocultar secciones tradicionales
  };

  const switchToWebMode = () => {
    setGameMode(false);
    setShowContent(true); // Mostrar secciones tradicionales
  };

  const toggleMode = () => {
    if (gameMode) {
      switchToWebMode();
    } else {
      switchToGameMode();
    }
  };

  return {
    gameMode,
    showContent,
    switchToGameMode,
    switchToWebMode,
    toggleMode
  };
};


