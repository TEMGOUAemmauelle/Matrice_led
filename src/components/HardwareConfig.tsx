import React from 'react';
import './HardwareConfig.css';

import type { HardwareConfig } from '../types';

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
                        <span>Inverser Bits (D0↔D7)</span>
                        <input
                            type="checkbox"
                            checked={config.invertBits}
                            onChange={(e) => onChange({ ...config, invertBits: e.target.checked })}
                        />
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <span>Inverser Polarité (Low)</span>
                        <input
                            type="checkbox"
                            checked={config.invertPolarity}
                            onChange={(e) => onChange({ ...config, invertPolarity: e.target.checked })}
                        />
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <span>Flip Horizontal (X)</span>
                        <input
                            type="checkbox"
                            checked={config.flipXAxis}
                            onChange={(e) => onChange({ ...config, flipXAxis: e.target.checked })}
                        />
                    </label>
                </div>

                <div className="config-item">
                    <label className="config-label">
                        <span>Flip Vertical (Y)</span>
                        <input
                            type="checkbox"
                            checked={config.flipYAxis}
                            onChange={(e) => onChange({ ...config, flipYAxis: e.target.checked })}
                        />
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
