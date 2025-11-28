import React from 'react';
import './HardwareConfig.css';

interface HardwareConfig {
    invertBits: boolean;
    invertPolarity: boolean;
    flipXAxis: boolean;
    flipYAxis: boolean;
    offsetY: number;
}

interface HardwareConfigProps {
    config: HardwareConfig;
    onChange: (config: HardwareConfig) => void;
}

const HardwareConfigComponent: React.FC<HardwareConfigProps> = ({ config, onChange }) => {
    return (
        <div className="hardware-section">
            <h3 className="section-header">Configuration Matérielle</h3>

            <div className="hardware-content">
                <div className="config-item">
                    <label className="config-label">
                        <input
                            type="checkbox"
                            checked={config.invertBits}
                            onChange={(e) => onChange({ ...config, invertBits: e.target.checked })}
                        />
                        <span>Inverser Bits (D0↔D7)</span>
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <input
                            type="checkbox"
                            checked={config.invertPolarity}
                            onChange={(e) => onChange({ ...config, invertPolarity: e.target.checked })}
                        />
                        <span>Inverser Polarité (Low)</span>
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <input
                            type="checkbox"
                            checked={config.flipXAxis}
                            onChange={(e) => onChange({ ...config, flipXAxis: e.target.checked })}
                        />
                        <span>Flip Horizontal (X)</span>
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <input
                            type="checkbox"
                            checked={config.flipYAxis}
                            onChange={(e) => onChange({ ...config, flipYAxis: e.target.checked })}
                        />
                        <span>Flip Vertical (Y)</span>
                    </label>
                </div>

                <div className="config-item offset-item">
                    <label className="offset-label">Offset Y</label>
                    <input
                        type="number"
                        value={config.offsetY}
                        onChange={(e) => onChange({ ...config, offsetY: parseInt(e.target.value) || 0 })}
                        min="-8"
                        max="8"
                        className="offset-input"
                    />
                </div>
            </div>
        </div>
    );
};

export default HardwareConfigComponent;
