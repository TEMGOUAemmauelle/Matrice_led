import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import LEDMatrix from './components/LEDMatrix';
import Timeline from './components/Timeline';
import AnimationControls from './components/AnimationControls';
import DirectionalTools from './components/DirectionalTools';
import HardwareConfigComponent from './components/HardwareConfig';
import MemoryManagement from './components/MemoryManagement';
import {
  createEmptyMatrix,
  copyMatrix,
  rotateLeft,
  rotateRight,
  shiftUp,
  shiftDown,
  shiftLeft,
  shiftRight,
  applyFlipX,
  applyFlipY,
  MATRIX_SIZE
} from './utils/matrixUtils';
import {
  generateEEPROMBinaries,
  type Frame,
  type HardwareConfig,
  type MemoryConfig
} from './utils/eepromGenerator';

/**
 * Configuration de l'animation
 * @property isPlaying - Si l'animation est en cours de lecture
 * @property speed - Vitesse en images par seconde (FPS)
 */
interface AnimationConfig {
  isPlaying: boolean;
  speed: number;
}

function App() {
  // État des frames (images de l'animation)
  const [frames, setFrames] = useState<Frame[]>([
    { id: 1, name: 'Frame 1', matrix: createEmptyMatrix() }
  ]);

  // Index de la frame actuellement affichée
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);

  // Configuration de l'animation
  const [animationConfig, setAnimationConfig] = useState<AnimationConfig>({
    isPlaying: false,
    speed: 10 // FPS par défaut
  });

  // Configuration matérielle (pour l'export binaire)
  const [hardwareConfig, setHardwareConfig] = useState<HardwareConfig>({
    invertBits: true,        // Recommandé: Corrige l'ordre des bits (D0<->D7)
    invertPolarity: true,    // Recommandé: Pour anode commune (0=ON, 1=OFF)
    flipXAxis: true,         // Recommandé: Corrige l'effet miroir gauche/droite
    flipYAxis: false,        // Recommandé: Désactivé par défaut
    offsetY: -1              // Recommandé: Corrige le décalage circulaire du compteur
  });

  // Configuration de la mémoire EEPROM
  const [memoryConfig, setMemoryConfig] = useState<MemoryConfig>({
    loopSize: 48, // Taille de la boucle d'animation
    offset: 0     // Décalage mémoire
  });

  // Boucle d'animation
  useEffect(() => {
    if (!animationConfig.isPlaying || frames.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentFrameIndex(prev => (prev + 1) % frames.length);
    }, 1000 / animationConfig.speed);

    return () => clearInterval(interval);
  }, [animationConfig.isPlaying, animationConfig.speed, frames.length]);

  // Gestion des Frames : Ajouter
  const handleAddFrame = useCallback(() => {
    const newFrame: Frame = {
      id: Date.now(),
      name: `Frame ${frames.length + 1}`,
      matrix: createEmptyMatrix()
    };
    setFrames([...frames, newFrame]);
    setCurrentFrameIndex(frames.length);
  }, [frames]);

  // Gestion des Frames : Dupliquer
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleDuplicateFrame = useCallback(() => {
    const currentFrame = frames[currentFrameIndex];
    const newFrame: Frame = {
      id: Date.now(),
      name: `Frame ${frames.length + 1}`,
      matrix: copyMatrix(currentFrame.matrix)
    };
    const newFrames = [...frames];
    newFrames.splice(currentFrameIndex + 1, 0, newFrame);
    setFrames(newFrames);
    setCurrentFrameIndex(currentFrameIndex + 1);
  }, [frames, currentFrameIndex]);

  // Gestion des Frames : Supprimer
  const handleDeleteFrame = useCallback(() => {
    if (frames.length <= 1) return;
    const newFrames = frames.filter((_, index) => index !== currentFrameIndex);
    setFrames(newFrames);
    setCurrentFrameIndex(Math.min(currentFrameIndex, newFrames.length - 1));
  }, [frames, currentFrameIndex]);

  // Manipulation de la Matrice LED (Allumer/Éteindre)
  const handleLEDToggle = useCallback((row: number, col: number) => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix[row][col] = !newFrames[currentFrameIndex].matrix[row][col];
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  // Outils Directionnels : Rotations
  const handleRotateLeft = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = rotateLeft(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  const handleRotateRight = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = rotateRight(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  // Outils Directionnels : Déplacements (Shift)
  const handleShiftUp = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = shiftUp(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  const handleShiftDown = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = shiftDown(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  const handleShiftLeft = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = shiftLeft(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  const handleShiftRight = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = shiftRight(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  // Outils Directionnels : Miroirs
  const handleMirrorX = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = applyFlipX(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  const handleMirrorY = useCallback(() => {
    const newFrames = [...frames];
    newFrames[currentFrameIndex].matrix = applyFlipY(newFrames[currentFrameIndex].matrix);
    setFrames(newFrames);
  }, [frames, currentFrameIndex]);

  // Opérations Fichiers : Générer Binaires EEPROM
  const handleGenerate = useCallback(() => {
    generateEEPROMBinaries(frames, hardwareConfig, memoryConfig);
  }, [frames, hardwareConfig, memoryConfig]);

  // Opérations Fichiers : Sauvegarder Projet JSON
  const handleSaveProject = useCallback(() => {
    const projectData = {
      version: '1.0',
      matrixSize: MATRIX_SIZE,
      frames: frames.map(frame => ({
        id: frame.id,
        name: frame.name,
        matrix: frame.matrix
      })),
      hardwareConfig,
      memoryConfig,
      animationConfig
    };

    const dataStr = JSON.stringify(projectData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `matrix-studio-projet-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }, [frames, hardwareConfig, memoryConfig, animationConfig]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="header-icon">⊞</div>
          <h1>Matrix Studio</h1>
        </div>

        {/* Bouton Sauvegarder dans le header */}
        <button className="header-save-btn" onClick={handleSaveProject} title="Sauvegarder le projet (JSON)">
          💾 Sauvegarder
        </button>
      </header>

      <div className="app-content">
        {/* Panneau Gauche - Timeline */}
        <div className="app-sidebar-left">
          <Timeline
            frames={frames}
            currentFrameIndex={currentFrameIndex}
            onFrameSelect={setCurrentFrameIndex}
            onAddFrame={handleAddFrame}
            onDeleteFrame={handleDeleteFrame}
          />
        </div>

        {/* Centre - Matrice LED */}
        <div className="app-center">
          <LEDMatrix
            matrix={frames[currentFrameIndex].matrix}
            onLEDToggle={handleLEDToggle}
          />

          {/* Outils Flottants */}
          <DirectionalTools
            onRotateLeft={handleRotateLeft}
            onRotateRight={handleRotateRight}
            onShiftUp={handleShiftUp}
            onShiftDown={handleShiftDown}
            onShiftLeft={handleShiftLeft}
            onShiftRight={handleShiftRight}
            onMirrorX={handleMirrorX}
            onMirrorY={handleMirrorY}
          />
        </div>

        {/* Panneau Droit - Contrôles */}
        <div className="app-sidebar-right">
          <AnimationControls
            isPlaying={animationConfig.isPlaying}
            speed={animationConfig.speed}
            onPlayPause={() => setAnimationConfig({ ...animationConfig, isPlaying: !animationConfig.isPlaying })}
            onSpeedChange={(speed) => setAnimationConfig({ ...animationConfig, speed })}
          />

          <HardwareConfigComponent
            config={hardwareConfig}
            onChange={setHardwareConfig}
          />

          <MemoryManagement
            config={memoryConfig}
            onChange={setMemoryConfig}
            onGenerate={handleGenerate}
            onExportJSON={handleSaveProject}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
