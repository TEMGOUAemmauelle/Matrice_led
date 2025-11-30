import { useState, useEffect, useCallback } from 'react';
import './App.css';
import LEDMatrix from './components/LEDMatrix';
import Timeline from './components/Timeline';
import AnimationControls from './components/AnimationControls';
import DirectionalTools from './components/DirectionalTools';
import MatrixToolbar from './components/MatrixToolbar';
import HardwareConfigComponent from './components/HardwareConfig';
import MemoryManagement from './components/MemoryManagement';
import HelpModal from './components/HelpModal';
import ConfirmDialog from './components/ConfirmDialog';
import JSZip from 'jszip';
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
  generateEEPROMBinaries
} from './utils/matrixUtils';
import type { Frame, HardwareConfig, MemoryConfig } from './types';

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

  // État du modal d'aide
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // État de la confirmation de suppression
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  // État de notification
  const [notification, setNotification] = useState<{ message: string; show: boolean }>({ message: '', show: false });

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
  const handleDuplicateFrame = useCallback((index: number) => {
    const frameToDuplicate = frames[index];
    const newFrame: Frame = {
      id: Date.now(),
      name: `Frame ${frames.length + 1}`,
      matrix: copyMatrix(frameToDuplicate.matrix)
    };
    const newFrames = [...frames];
    newFrames.splice(index + 1, 0, newFrame);
    setFrames(newFrames);
    setCurrentFrameIndex(index + 1);
  }, [frames]);

  // Gestion des Frames : Réorganiser
  const handleReorderFrames = useCallback((dragIndex: number, hoverIndex: number) => {
    const newFrames = [...frames];
    const [draggedFrame] = newFrames.splice(dragIndex, 1);
    newFrames.splice(hoverIndex, 0, draggedFrame);
    setFrames(newFrames);

    // Ajuster l'index courant si nécessaire
    if (currentFrameIndex === dragIndex) {
      setCurrentFrameIndex(hoverIndex);
    } else if (currentFrameIndex === hoverIndex && dragIndex < hoverIndex) {
      setCurrentFrameIndex(currentFrameIndex - 1);
    } else if (currentFrameIndex === hoverIndex && dragIndex > hoverIndex) {
      setCurrentFrameIndex(currentFrameIndex + 1);
    }
  }, [frames, currentFrameIndex]);

  // Gestion des Frames : Supprimer
  const handleDeleteFrame = useCallback(() => {
    if (frames.length <= 1) return;
    setConfirmDeleteOpen(true);
  }, [frames.length]);

  // Confirmation de suppression
  const confirmDelete = useCallback(() => {
    const newFrames = frames.filter((_, index) => index !== currentFrameIndex);
    setFrames(newFrames);
    setCurrentFrameIndex(Math.min(currentFrameIndex, newFrames.length - 1));
    setConfirmDeleteOpen(false);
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
  const handleGenerateBinary = useCallback(() => {
    const { binaryData, metadata } = generateEEPROMBinaries(frames, hardwareConfig, memoryConfig);
    console.log('Binary generated:', { binaryData, metadata });

    // Afficher notification de succès
    setNotification({ message: '✓ Fichier binaire généré avec succès !', show: true });
    setTimeout(() => setNotification({ message: '', show: false }), 3000);
  }, [frames, hardwareConfig, memoryConfig]);

  // Opérations Fichiers  // Sauvegarde du projet (Export ZIP avec JSON + binaires)
  const handleSaveProject = useCallback(async () => {
    try {
      const zip = new JSZip();

      // 1. Ajouter le fichier JSON du projet
      const projectData = {
        version: '1.0',
        exportDate: new Date().toISOString(),
        frames: frames.map(frame => ({
          id: frame.id,
          name: frame.name,
          matrix: frame.matrix
        })),
        hardwareConfig,
        memoryConfig,
        animationConfig
      };
      zip.file('project.json', JSON.stringify(projectData, null, 2));

      // 2. Générer et ajouter les fichiers binaires
      const { binaryData, metadata } = generateEEPROMBinaries(frames, hardwareConfig, memoryConfig);

      if (binaryData && binaryData.length > 0) {
        zip.file('eeprom.bin', new Uint8Array(binaryData));
        zip.file('metadata.txt', metadata);
      }

      // 3. Générer le ZIP et télécharger
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `matrix-studio-projet-${Date.now()}.zip`;
      link.click();
      URL.revokeObjectURL(url);

      // Afficher notification de succès
      setNotification({ message: '✓ Projet sauvegardé avec succès !', show: true });
      setTimeout(() => setNotification({ message: '', show: false }), 3000);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      setNotification({ message: '✗ Erreur lors de la sauvegarde', show: true });
      setTimeout(() => setNotification({ message: '', show: false }), 3000);
    }
  }, [frames, hardwareConfig, memoryConfig, animationConfig]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <div className="header-icon">⊞</div>
          <h1>Matrix Studio</h1>
        </div>

        {/* Bouton Sauvegarder dans le header */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="header-help-btn"
            onClick={() => setIsHelpOpen(true)}
            title="Aide"
            style={{
              background: 'transparent',
              border: '1px solid var(--color-border)',
              fontSize: '1.2rem',
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%'
            }}
          >
            ?
          </button>
          <button className="header-save-btn" onClick={handleSaveProject} title="Sauvegarder le projet (JSON)">
            💾 Sauvegarder
          </button>
        </div>
      </header>

      <div className="app-content">
        {/* Panneau Gauche - Timeline */}
        <div className="app-sidebar-left">
          <Timeline
            frames={frames}
            currentFrameIndex={currentFrameIndex}
            onFrameSelect={setCurrentFrameIndex}
            onReorderFrames={handleReorderFrames}
          />
        </div>

        {/* Centre - Matrice LED */}
        <div className="app-center">
          <LEDMatrix
            matrix={frames[currentFrameIndex].matrix}
            onLEDToggle={handleLEDToggle}
          />

          <MatrixToolbar
            onAdd={handleAddFrame}
            onDuplicate={() => handleDuplicateFrame(currentFrameIndex)}
            onDelete={handleDeleteFrame}
            canDelete={frames.length > 1}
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
            onGenerate={handleGenerateBinary}
            onExportJSON={handleSaveProject}
          />
        </div>
        {/* Modal d'aide */}
        <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

        {/* Dialog de confirmation de suppression */}
        <ConfirmDialog
          isOpen={confirmDeleteOpen}
          title="Supprimer la frame ?"
          message="Êtes-vous sûr de vouloir supprimer cette frame ? Cette action est irréversible."
          onConfirm={confirmDelete}
          onCancel={() => setConfirmDeleteOpen(false)}
          confirmText="Supprimer"
          cancelText="Annuler"
        />

        {/* Notification toast */}
        {notification.show && (
          <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: 'linear-gradient(135deg, #1a1f2e 0%, #13131a 100%)',
            color: 'white',
            padding: '16px 24px',
            borderRadius: '12px',
            border: '1px solid var(--color-border)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
            zIndex: 3000,
            animation: 'slideInUp 0.3s ease-out',
            fontSize: '14px',
            fontWeight: 500
          }}>
            {notification.message}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;