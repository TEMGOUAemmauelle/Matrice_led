import React from 'react';
import './AnimationControls.css';

interface AnimationControlsProps {
    isPlaying: boolean;
    speed: number;
    onPlayPause: () => void;
    onSpeedChange: (speed: number) => void;
}

const AnimationControls: React.FC<AnimationControlsProps> = ({
    isPlaying,
    speed,
    onPlayPause,
    onSpeedChange,
}) => {
    return (
        <div className="animation-section">
            <h3 className="section-header">Animation</h3>

            <div className="animation-controls">
                <button
                    className={`play-button ${isPlaying ? 'playing' : ''}`}
                    onClick={onPlayPause}
                    title={isPlaying ? 'Pause' : 'Lecture'}
                >
                    {isPlaying ? '⏸' : '▶'}
                </button>

                <div className="speed-control-wrapper">
                    <label>Vitesse (FPS)</label>
                    <input
                        type="range"
                        min="1"
                        max="60"
                        value={speed}
                        onChange={(e) => onSpeedChange(parseInt(e.target.value))}
                        className="speed-slider"
                    />
                    <div className="speed-value">{speed}</div>
                </div>
            </div>
        </div>
    );
};

export default AnimationControls;
