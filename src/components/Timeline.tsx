import React from 'react';
import './Timeline.css';

interface Frame {
  id: number;
  name: string;
  matrix: boolean[][];
}

interface TimelineProps {
  frames: Frame[];
  currentFrameIndex: number;
  onFrameSelect: (index: number) => void;
  onAddFrame: () => void;
  onDeleteFrame: () => void;
}

const Timeline: React.FC<TimelineProps> = ({
  frames,
  currentFrameIndex,
  onFrameSelect,
  onAddFrame,
  onDeleteFrame,
}) => {
  // Render mini matrix preview
  const renderMiniMatrix = (matrix: boolean[][]) => {
    return (
      <div className="mini-matrix">
        {matrix.map((row, rowIndex) => (
          <div key={rowIndex} className="mini-row">
            {row.map((isOn, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`mini-led ${isOn ? 'mini-led-on' : 'mini-led-off'}`}
              />
            ))}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="timeline-section">
      <h3 className="timeline-header">Timeline</h3>

      <div className="timeline-frames-container">
        {frames.map((frame, index) => (
          <div
            key={frame.id}
            className={`timeline-frame-box ${index === currentFrameIndex ? 'active' : ''}`}
            onClick={() => onFrameSelect(index)}
          >
            {renderMiniMatrix(frame.matrix)}
            <span className="frame-number">{index + 1}</span>
          </div>
        ))}

        <button className="timeline-add-btn" onClick={onAddFrame} title="Ajouter une frame">
          +
        </button>

        <button
          className="timeline-delete-btn"
          onClick={onDeleteFrame}
          disabled={frames.length <= 1}
          title="Supprimer la frame"
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default Timeline;
