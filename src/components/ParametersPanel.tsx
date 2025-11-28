import React from 'react';
import './ParametersPanel.css';
import DirectionControls from './DirectionControls';

interface AnimationConfig {
    isPlaying: boolean;
    speed: number;
}

interface HardwareConfig {
    invertBits: boolean;
    invertPolarity: boolean;
    flipHorizontal: boolean;
    flipVertical: boolean;
    offsetY: number;
}

interface MemoryConfig {
    loopSize: number;
}

interface ParametersPanelProps {
    animationConfig: AnimationConfig;
    hardwareConfig: HardwareConfig;
    memoryConfig: MemoryConfig;
    onAnimationChange: (config: Partial<AnimationConfig>) => void;
    onHardwareChange: (config: Partial<HardwareConfig>) => void;
    onMemoryChange: (config: Partial<MemoryConfig>) => void;
    onGenerate: () => void;
    onSave: () => void;
    onLoad: () => void;
    onDirectionChange: (direction: string) => void;
    onRotate: (degrees: number) => void;
    onMirror: (axis: 'x' | 'y') => void;
}

const ParametersPanel: React.FC<ParametersPanelProps> = ({
    animationConfig,
    hardwareConfig,
    memoryConfig,
    onAnimationChange,
    onHardwareChange,
    onMemoryChange,
    onGenerate,
    onSave,
    onLoad,
    onDirectionChange,
    onRotate,
    onMirror,
}) => {
    return (
        <div className="parameters-panel">
            {/* ANIMATION Section */}
            <div className="section">
                <div className="section-title">ANIMATION</div>
                <button
                    className={`btn-primary btn-block ${animationConfig.isPlaying ? 'playing' : ''}`}
                    onClick={() => onAnimationChange({ isPlaying: !animationConfig.isPlaying })}
                >
                    {animationConfig.isPlaying ? '⏸ PAUSE' : '► LECTURE'}
                </button>
                <div className="speed-control">
                    <label>Vitesse (ms)</label>
                    <input
                        type="range"
                        min="50"
                        max="2000"
                        step="50"
                        value={animationConfig.speed}
                        onChange={(e) => onAnimationChange({ speed: parseInt(e.target.value) })}
                    />
                    <input
                        type="number"
                        min="50"
                        max="2000"
                        step="50"
                        value={animationConfig.speed}
                        onChange={(e) => onAnimationChange({ speed: parseInt(e.target.value) })}
                        className="speed-input"
                    />
                </div>
            </div>

            {/* HARDWARE CONFIG Section */}
            <div className="section">
                <div className="section-title">HARDWARE CONFIG</div>
                <div className="checkbox-list">
                    <div className="checkbox-wrapper">
                        <input
                            type="checkbox"
                            id="invertBits"
                            checked={hardwareConfig.invertBits}
                            onChange={(e) => onHardwareChange({ invertBits: e.target.checked })}
                        />
                        <label htmlFor="invertBits">Inverser Bits (D0↔D7)</label>
                    </div>
                    <div className="checkbox-wrapper">
                        <input
                            type="checkbox"
                            id="invertPolarity"
                            checked={hardwareConfig.invertPolarity}
                            onChange={(e) => onHardwareChange({ invertPolarity: e.target.checked })}
                        />
                        <label htmlFor="invertPolarity">Inverser Polarité (Low)</label>
                    </div>
                    <div className="checkbox-wrapper">
                        <input
                            type="checkbox"
                            id="flipHorizontal"
                            checked={hardwareConfig.flipHorizontal}
                            onChange={(e) => onHardwareChange({ flipHorizontal: e.target.checked })}
                        />
                        <label htmlFor="flipHorizontal">Flip Horizontal (X)</label>
                    </div>
                    <div className="checkbox-wrapper">
                        <input
                            type="checkbox"
                            id="flipVertical"
                            checked={hardwareConfig.flipVertical}
                            onChange={(e) => onHardwareChange({ flipVertical: e.target.checked })}
                        />
                        <label htmlFor="flipVertical">Flip Vertical (Y)</label>
                    </div>
                </div>
                <div className="offset-control">
                    <label htmlFor="offsetY">Offset Y</label>
                    <input
                        type="number"
                        id="offsetY"
                        value={hardwareConfig.offsetY}
                        onChange={(e) => onHardwareChange({ offsetY: parseInt(e.target.value) })}
                    />
                </div>
            </div>

            {/* DIRECTION Section */}
            <DirectionControls
                onDirectionChange={onDirectionChange}
                onRotate={onRotate}
                onMirror={onMirror}
            />

            {/* GESTION MÉMOIRE Section */}
            <div className="section">
                <div className="section-title">GESTION MÉMOIRE</div>
                <div className="memory-control">
                    <label htmlFor="loopSize">Taille Boucle Hardware</label>
                    <select
                        id="loopSize"
                        value={memoryConfig.loopSize}
                        onChange={(e) => onMemoryChange({ loopSize: parseInt(e.target.value) })}
                    >
                        <option value={16}>16</option>
                        <option value={32}>32</option>
                        <option value={64}>64</option>
                        <option value={128}>128</option>
                        <option value={256}>256</option>
                    </select>
                </div>
                <button className="btn-success btn-block btn-lg generate-btn" onClick={onGenerate}>
                    GÉNÉRER BINAIRES
                </button>
                <div className="project-buttons">
                    <button className="btn-block" onClick={onSave}>
                        Sauvegarder Projet
                    </button>
                    <button className="btn-block" onClick={onLoad}>
                        Charger Projet
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ParametersPanel;
