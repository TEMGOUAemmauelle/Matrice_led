import React from 'react';
import './DirectionControls.css';

interface DirectionControlsProps {
    onDirectionChange: (direction: string) => void;
    onRotate: (degrees: number) => void;
    onMirror: (axis: 'x' | 'y') => void;
}

const DirectionControls: React.FC<DirectionControlsProps> = ({
    onDirectionChange,
    onRotate,
    onMirror,
}) => {
    const [mirrorX, setMirrorX] = React.useState(false);
    const [mirrorY, setMirrorY] = React.useState(false);

    const handleMirrorX = () => {
        setMirrorX(!mirrorX);
        onMirror('x');
    };

    const handleMirrorY = () => {
        setMirrorY(!mirrorY);
        onMirror('y');
    };

    return (
        <div className="section direction-section">
            <div className="section-title">DIRECTION</div>

            {/* Directional Pad */}
            <div className="direction-pad">
                <button
                    className="dir-btn dir-up"
                    onClick={() => onDirectionChange('up')}
                    title="Haut"
                >
                    ▲
                </button>
                <button
                    className="dir-btn dir-left"
                    onClick={() => onDirectionChange('left')}
                    title="Gauche"
                >
                    ◄
                </button>
                <div className="dir-center"></div>
                <button
                    className="dir-btn dir-right"
                    onClick={() => onDirectionChange('right')}
                    title="Droite"
                >
                    ►
                </button>
                <button
                    className="dir-btn dir-down"
                    onClick={() => onDirectionChange('down')}
                    title="Bas"
                >
                    ▼
                </button>
            </div>

            {/* Rotation Buttons */}
            <div className="rotation-controls">
                <button onClick={() => onRotate(90)} className="btn-sm">
                    Rotation 90°
                </button>
                <button onClick={() => onRotate(180)} className="btn-sm">
                    Rotation 180°
                </button>
                <button onClick={() => onRotate(270)} className="btn-sm">
                    Rotation 270°
                </button>
            </div>

            {/* Mirror Controls */}
            <div className="mirror-controls">
                <div className="checkbox-wrapper">
                    <input
                        type="checkbox"
                        id="mirrorX"
                        checked={mirrorX}
                        onChange={handleMirrorX}
                    />
                    <label htmlFor="mirrorX">Miroir X</label>
                </div>
                <div className="checkbox-wrapper">
                    <input
                        type="checkbox"
                        id="mirrorY"
                        checked={mirrorY}
                        onChange={handleMirrorY}
                    />
                    <label htmlFor="mirrorY">Miroir Y</label>
                </div>
            </div>
        </div>
    );
};

export default DirectionControls;
