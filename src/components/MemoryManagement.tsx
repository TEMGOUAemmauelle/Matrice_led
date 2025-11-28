import React from 'react';
import './MemoryManagement.css';

interface MemoryConfig {
    loopSize: number;
    offset: number;
}

interface MemoryManagementProps {
    config: MemoryConfig;
    onChange: (config: MemoryConfig) => void;
    onGenerate: () => void;
    onExportJSON: () => void;
}

const MemoryManagement: React.FC<MemoryManagementProps> = ({ config, onChange, onGenerate, onExportJSON }) => {
    return (
        <div className="memory-section">
            <h3 className="section-header">Gestion Mémoire</h3>

            <div className="memory-content">
                <div className="memory-inputs">
                    <div className="input-group">
                        <label>Taille Boucle</label>
                        <input
                            type="number"
                            value={config.loopSize}
                            onChange={(e) => onChange({ ...config, loopSize: parseInt(e.target.value) || 0 })}
                            min="1"
                            max="256"
                        />
                    </div>

                    <div className="input-group">
                        <label>Décalage</label>
                        <input
                            type="number"
                            value={config.offset}
                            onChange={(e) => onChange({ ...config, offset: parseInt(e.target.value) || 0 })}
                            min="0"
                            max="255"
                        />
                    </div>
                </div>

                <button className="generate-button" onClick={onGenerate}>
                    Générer Binaire
                </button>

                <button className="export-json-button" onClick={onExportJSON}>
                    Exporter JSON
                </button>
            </div>
        </div>
    );
};

export default MemoryManagement;
