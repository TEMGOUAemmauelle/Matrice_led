import React from 'react';
import './LEDMatrix.css';

interface LEDMatrixProps {
    matrix: boolean[][];
    onLEDToggle: (row: number, col: number) => void;
}

const LEDMatrix: React.FC<LEDMatrixProps> = ({ matrix, onLEDToggle }) => {
    const [isDrawing, setIsDrawing] = React.useState(false);
    const [drawMode, setDrawMode] = React.useState<boolean | null>(null);

    const rows = matrix.length;
    const cols = matrix[0]?.length || 0;

    const handleMouseDown = (row: number, col: number) => {
        const newState = !matrix[row][col];
        setDrawMode(newState);
        setIsDrawing(true);
        onLEDToggle(row, col);
    };

    const handleMouseEnter = (row: number, col: number) => {
        if (isDrawing && drawMode !== null) {
            if (matrix[row][col] !== drawMode) {
                onLEDToggle(row, col);
            }
        }
    };

    React.useEffect(() => {
        const handleGlobalMouseUp = () => {
            setIsDrawing(false);
            setDrawMode(null);
        };

        window.addEventListener('mouseup', handleGlobalMouseUp);
        return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
    }, []);

    return (
        <div className="led-matrix-section">


            <div className="led-matrix-wrapper">
                <div
                    className="led-matrix"
                    style={{
                        gridTemplateRows: `repeat(${rows}, 1fr)`,
                        gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    }}
                >
                    {/* Horizontal demarcation line (exactly at center) */}
                    <div className="demarcation-line demarcation-horizontal" />

                    {/* Vertical demarcation line (exactly at center) */}
                    <div className="demarcation-line demarcation-vertical" />

                    {/* LED Grid */}
                    {matrix.map((row, rowIndex) =>
                        row.map((isOn, colIndex) => (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={`led ${isOn ? 'led-on' : 'led-off'}`}
                                onMouseDown={() => handleMouseDown(rowIndex, colIndex)}
                                onMouseEnter={() => handleMouseEnter(rowIndex, colIndex)}
                                style={{
                                    gridRow: rowIndex + 1,
                                    gridColumn: colIndex + 1,
                                }}
                            />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default LEDMatrix;
