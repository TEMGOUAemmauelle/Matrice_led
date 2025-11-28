import React, { useState } from 'react';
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
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className={`floating-tools-container ${isOpen ? 'open' : ''}`}
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <button
                className="floating-toggle-btn"
                title="Outils"
            >
                ✥
            </button>

            <div className="floating-content">
                <h3 className="floating-header">Outils</h3>

                {/* Rotation buttons */}
                <div className="rotation-row">
                    <button className="tool-btn rotate-btn" onClick={onRotateLeft} title="Rotation gauche">
                        ↺
                    </button>
                    <button className="tool-btn rotate-btn" onClick={onRotateRight} title="Rotation droite">
                        ↻
                    </button>
                </div>

                {/* Directional pad */}
                <div className="direction-pad">
                    <button className="dir-btn dir-up" onClick={onShiftUp} title="Haut">▲</button>
                    <button className="dir-btn dir-left" onClick={onShiftLeft} title="Gauche">◄</button>
                    <div className="dir-center"></div>
                    <button className="dir-btn dir-right" onClick={onShiftRight} title="Droite">►</button>
                    <button className="dir-btn dir-down" onClick={onShiftDown} title="Bas">▼</button>
                </div>

                {/* Mirror controls */}
                <div className="mirror-row">
                    <button className="tool-btn mirror-btn" onClick={onMirrorX}>
                        Miroir X
                    </button>
                    <button className="tool-btn mirror-btn" onClick={onMirrorY}>
                        Miroir Y
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DirectionalTools;
