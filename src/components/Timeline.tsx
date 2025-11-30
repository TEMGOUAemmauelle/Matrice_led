import React from 'react';
import './Timeline.css';

import type { Frame } from '../types';

interface TimelineProps {
  frames: Frame[];
  currentFrameIndex: number;
  onFrameSelect: (index: number) => void;
  onReorderFrames: (dragIndex: number, hoverIndex: number) => void;
}

const Timeline: React.FC<TimelineProps> = ({
  frames,
  currentFrameIndex,
  onFrameSelect,
  onReorderFrames,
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

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer.setData('text/plain', index.toString());
    e.dataTransfer.effectAllowed = 'move';
    // Add a class to the dragged element for styling
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.classList.remove('dragging');
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, dropIndex: number) => {
    e.preventDefault();
    const dragIndexStr = e.dataTransfer.getData('text/plain');
    const dragIndex = parseInt(dragIndexStr, 10);

    if (dragIndex !== dropIndex) {
      onReorderFrames(dragIndex, dropIndex);
    }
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
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
          >
            {renderMiniMatrix(frame.matrix)}
            <span className="frame-number">{index + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
