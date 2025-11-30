import React from 'react';
import './DirectionalTools.css';

interface DirectionalToolsProps {
    onRotateLeft: () => void;
    onRotateRight: () => void;
    onShiftUp: () => void;
    onShiftDown: () => void;
    onShiftLeft: () => void;
    onShiftRight: () => void;
    onMirrorX: () => void;
    onMirrorY: () => void;
}

const DirectionalTools: React.FC<DirectionalToolsProps> = ({
    onRotateLeft,
    onRotateRight,
    onShiftUp,
    onShiftDown,
    onShiftLeft,
    onShiftRight,
    onMirrorX,
    onMirrorY,
}) => {
    return (
        <div className="directional-tools-panel">
            <div className="tools-grid">
                {/* Row 1: Rotate Left, Up, Rotate Right */}
                <button className="tool-grid-btn rotate-left" onClick={onRotateLeft} title="Rotation gauche">
                    ↺
                </button>
                <button className="tool-grid-btn arrow-up" onClick={onShiftUp} title="Haut">
                    ↑
                </button>
                <button className="tool-grid-btn rotate-right" onClick={onRotateRight} title="Rotation droite">
                    ↻
                </button>

                {/* Row 2: Left, Empty Center, Right */}
                <button className="tool-grid-btn arrow-left" onClick={onShiftLeft} title="Gauche">
                    ←
                </button>
                <div className="tool-grid-center"></div>
                <button className="tool-grid-btn arrow-right" onClick={onShiftRight} title="Droite">
                    →
                </button>

                {/* Row 3: Empty, Down, Empty */}
                <div className="tool-grid-empty"></div>
                <button className="tool-grid-btn arrow-down" onClick={onShiftDown} title="Bas">
                    ↓
                </button>
                <div className="tool-grid-empty"></div>
            </div>

            {/* Mirror buttons */}
            <div className="mirror-controls">
                <button className="mirror-btn" onClick={onMirrorX} title="Miroir horizontal">
                    Mirror X
                </button>
                <button className="mirror-btn" onClick={onMirrorY} title="Miroir vertical">
                    Mirror Y
                </button>
            </div>
        </div>
    );
};

export default DirectionalTools;
