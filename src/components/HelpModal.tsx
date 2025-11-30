import React from 'react';
import './HelpModal.css';

interface HelpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="help-modal-overlay" onClick={onClose}>
            <div className="help-modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="help-modal-header">
                    <h2>Guide d'utilisation - Matrix Studio</h2>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>

                <div className="help-modal-body">
                    <section>
                        <h3>1. Timeline (Barre latérale gauche)</h3>
                        <p>
                            Gérez les images (frames) de votre animation.
                            <ul>
                                <li><strong>Ajouter :</strong> Crée une nouvelle frame vide.</li>
                                <li><strong>Dupliquer :</strong> Copie la frame sélectionnée.</li>
                                <li><strong>Supprimer :</strong> Efface la frame sélectionnée.</li>
                                <li><strong>Sélection :</strong> Cliquez sur une frame pour l'éditer.</li>
                            </ul>
                        </p>
                    </section>

                    <section>
                        <h3>2. Matrice LED (Centre)</h3>
                        <p>
                            Dessinez votre motif en cliquant sur les LEDs.
                            <ul>
                                <li><strong>Clic gauche :</strong> Allumer/Éteindre une LED.</li>
                                <li><strong>Outils :</strong> Utilisez les boutons flottants pour effectuer des rotations, décalages et miroirs sur la frame active.</li>
                            </ul>
                        </p>
                    </section>

                    <section>
                        <h3>3. Contrôles & Configuration (Droite)</h3>
                        <p>
                            <ul>
                                <li><strong>Animation :</strong> Lancez la lecture et ajustez la vitesse (FPS).</li>
                                <li><strong>Hardware :</strong> Configurez l'export pour votre matériel (Anode/Cathode commune, inversion bits, etc.).</li>
                                <li><strong>Mémoire :</strong> Définissez la taille de la boucle et l'offset mémoire.</li>
                            </ul>
                        </p>
                    </section>

                    <section>
                        <h3>4. Exportation</h3>
                        <p>
                            <ul>
                                <li><strong>Sauvegarder :</strong> Télécharge le projet au format JSON.</li>
                                <li><strong>Générer Binaire :</strong> Prépare les données pour l'EEPROM (fonctionnalité à venir).</li>
                            </ul>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default HelpModal;
