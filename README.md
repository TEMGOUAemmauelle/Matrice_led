# Matrix Studio – Éditeur d'Animation LED & Générateur EEPROM

Matrix Studio est une application web moderne conçue pour créer des animations pour matrices LED 16x16 et générer les fichiers binaires EEPROM correspondants pour une architecture matérielle spécifique.

## 🚀 Fonctionnalités

### Édition
- **Matrice 16x16** : Dessinez vos motifs pixel par pixel.
- **Timeline** : Créez des animations image par image avec prévisualisation.
- **Outils** : Rotation, déplacement, miroir, inversion.

### Configuration Matérielle
- **Support 4 Quadrants** : Gère 4 matrices 8x8 assemblées.
- **Transformations** : Inversion de bits, inversion de polarité, flip X/Y, offset circulaire.
- **Optimisé pour Proteus** : Réglages par défaut validés pour la simulation.

### Export
- **Génération Binaire** : Crée 4 fichiers `.bin` (TL, TR, BL, BR) pour les 4 EEPROMs.
- **Sauvegarde Projet** : Export/Import complet au format JSON.

## 🛠 Installation

1. Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé.
2. Clonez ce dépôt.
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```
5. Ouvrez `http://localhost:5173` dans votre navigateur.

## 📖 Guide d'Utilisation

### 1. Création
- Utilisez la grille centrale pour dessiner.
- Ajoutez des frames dans la timeline à gauche.
- Utilisez les outils à droite pour modifier le motif.

### 2. Configuration
Dans le panneau de droite, ajustez les réglages selon votre hardware :
- **Inverser Bits** : Si l'ordre des bits est inversé (D0↔D7).
- **Inverser Polarité** : Pour les matrices à Anode Commune (0=ON).
- **Flip X/Y** : Pour corriger l'orientation.
- **Offset Y** : Pour corriger le décalage du compteur (-1 recommandé).

### 3. Export
- Cliquez sur **"Générer Binaire"** pour obtenir les 4 fichiers `.bin`.
- Cliquez sur **"Sauvegarder"** (en haut) pour sauvegarder votre projet.

## 📂 Structure du Projet

- `src/components/` : Composants React (Matrice, Timeline, Contrôles...).
- `src/utils/` : Logique métier (Génération binaire, transformations matricielles).
- `src/App.tsx` : Composant principal et gestion d'état.

## 📝 Auteur
Développé pour le projet de simulation Proteus Niveau 5.
