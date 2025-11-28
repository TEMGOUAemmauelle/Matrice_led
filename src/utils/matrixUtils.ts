// Matrix transformation utilities

export const MATRIX_SIZE = 16;

// Create empty matrix
export const createEmptyMatrix = (): boolean[][] => {
    return Array(MATRIX_SIZE).fill(null).map(() => Array(MATRIX_SIZE).fill(false));
};

// Deep copy matrix
export const copyMatrix = (matrix: boolean[][]): boolean[][] => {
    return matrix.map(row => [...row]);
};

// Apply Offset Y (circular shift)
export const applyOffsetY = (matrix: boolean[][], offset: number): boolean[][] => {
    if (offset === 0) return matrix;

    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            const newRow = (row + offset + MATRIX_SIZE) % MATRIX_SIZE;
            newMatrix[newRow][col] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Apply Flip Horizontal (X)
export const applyFlipX = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            newMatrix[row][MATRIX_SIZE - 1 - col] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Apply Flip Vertical (Y)
export const applyFlipY = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            newMatrix[MATRIX_SIZE - 1 - row][col] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Rotate matrix left (counter-clockwise 90°)
export const rotateLeft = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            newMatrix[MATRIX_SIZE - 1 - col][row] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Rotate matrix right (clockwise 90°)
export const rotateRight = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            newMatrix[col][MATRIX_SIZE - 1 - row] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Shift matrix up
export const shiftUp = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            const newRow = row === 0 ? MATRIX_SIZE - 1 : row - 1;
            newMatrix[newRow][col] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Shift matrix down
export const shiftDown = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            const newRow = row === MATRIX_SIZE - 1 ? 0 : row + 1;
            newMatrix[newRow][col] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Shift matrix left
export const shiftLeft = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            const newCol = col === 0 ? MATRIX_SIZE - 1 : col - 1;
            newMatrix[row][newCol] = matrix[row][col];
        }
    }
    return newMatrix;
};

// Shift matrix right
export const shiftRight = (matrix: boolean[][]): boolean[][] => {
    const newMatrix = createEmptyMatrix();
    for (let row = 0; row < MATRIX_SIZE; row++) {
        for (let col = 0; col < MATRIX_SIZE; col++) {
            const newCol = col === MATRIX_SIZE - 1 ? 0 : col + 1;
            newMatrix[row][newCol] = matrix[row][col];
        }
    }
    return newMatrix;
};
