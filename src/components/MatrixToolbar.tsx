import React from 'react';
import './MatrixToolbar.css';

interface MatrixToolbarProps {
    onAdd: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    canDelete: boolean;
}

const MatrixToolbar: React.FC<MatrixToolbarProps> = ({
    onAdd,
    onDuplicate,
    onDelete,
    canDelete
}) => {
    return (
        <div className="matrix-toolbar">
            <div className="toolbar-buttons-container">
                <button
                    className="matrix-tool-btn add"
                    onClick={onAdd}
                    title="Ajouter une frame"
                >
                    <span className="icon">+</span>
                </button>
                <button
                    className="matrix-tool-btn duplicate"
                    onClick={onDuplicate}
                    title="Dupliquer la frame"
                >
                    <span className="icon">❐</span>
                </button>
                <button
                    className="matrix-tool-btn delete"
                    onClick={onDelete}
                    disabled={!canDelete}
                    title="Supprimer la frame"
                >
                    <span className="icon">🗑</span>
                </button>
            </div>
        </div>
    );
};

export default MatrixToolbar;
