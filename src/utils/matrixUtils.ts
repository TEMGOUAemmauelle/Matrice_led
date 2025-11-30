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
// Generate EEPROM Binaries (based on Python main.py logic)
export const generateEEPROMBinaries = (frames: any[], hardwareConfig: any, memoryConfig: any) => {
    console.log('Generating EEPROM binaries...', { frames, hardwareConfig, memoryConfig });

    if (!frames || frames.length === 0) {
        return { binaryData: [], metadata: 'No frames to export' };
    }

    // 1. PREPARATION: Pattern Repeating (Memory Loop)
    const targetLoopSize = memoryConfig.loopSize || 64;
    const userFramesCount = frames.length;
    const finalSequence: any[] = [];

    // Fill target_loop_size slots with repeating pattern
    for (let i = 0; i < targetLoopSize; i++) {
        const frameToUse = frames[i % userFramesCount];
        finalSequence.push(frameToUse);
    }

    // 2. BINARY GENERATION for 4 quadrants (TL, TR, BL, BR)
    const dataTL: number[] = [];
    const dataTR: number[] = [];
    const dataBL: number[] = [];
    const dataBR: number[] = [];

    const bitRev = hardwareConfig.invertBits;
    const flipX = hardwareConfig.flipXAxis;
    const flipY = hardwareConfig.flipYAxis;
    const invPol = hardwareConfig.invertPolarity;
    const offsetVal = hardwareConfig.offsetY || 0;

    // Process each frame in the final sequence
    for (const frame of finalSequence) {
        const matrix = frame.matrix;

        // Function to process an 8x8 block
        const process8x8Block = (startRow: number, startCol: number): number[] => {
            const blockBytes: number[] = [];

            // Handle Flip Y: reverse row order if enabled
            const rowsRange: number[] = [];
            if (flipY) {
                for (let r = startRow + 7; r >= startRow; r--) {
                    rowsRange.push(r);
                }
            } else {
                for (let r = startRow; r < startRow + 8; r++) {
                    rowsRange.push(r);
                }
            }

            // Read raw rows
            const rawRows: boolean[][] = [];
            for (const r of rowsRange) {
                let rowPixels = matrix[r].slice(startCol, startCol + 8);
                if (flipX) {
                    rowPixels = rowPixels.reverse();
                }
                rawRows.push(rowPixels);
            }

            // Apply Offset (Circular Shift)
            const shiftedRows = applyCircularShift(rawRows, offsetVal);

            // Encode bytes
            for (let rowPixels of shiftedRows) {
                // Invert polarity if needed
                if (invPol) {
                    rowPixels = rowPixels.map(p => !p);
                }

                let byteVal = 0;
                for (let i = 0; i < rowPixels.length; i++) {
                    if (rowPixels[i]) {
                        const shift = bitRev ? (7 - i) : i;
                        byteVal |= (1 << shift);
                    }
                }
                blockBytes.push(byteVal);
            }

            return blockBytes;
        };

        // Process all 4 quadrants
        dataTL.push(...process8x8Block(0, 0));   // Top-Left
        dataTR.push(...process8x8Block(0, 8));   // Top-Right
        dataBL.push(...process8x8Block(8, 0));   // Bottom-Left
        dataBR.push(...process8x8Block(8, 8));   // Bottom-Right
    }

    // 3. Combine all data for single binary export
    // In the web version, we'll create a single file with all 4 quadrants
    const combinedData = [...dataTL, ...dataTR, ...dataBL, ...dataBR];

    const metadata = `EEPROM Binary Metadata
Generated: ${new Date().toISOString()}
User Frames: ${userFramesCount}
Generated Frames (with loop): ${targetLoopSize}
Matrix Size: 16x16 (4 quadrants of 8x8)
Hardware Config:
  - Invert Bits (D0↔D7): ${bitRev}
  - Invert Polarity (Active Low): ${invPol}
  - Flip Horizontal (X): ${flipX}
  - Flip Vertical (Y): ${flipY}
  - Offset Y: ${offsetVal}
Memory Config:
  - Loop Size: ${targetLoopSize}
  - Memory Offset: ${memoryConfig.offset || 0}
Size per EEPROM: ${Math.floor(combinedData.length / 4)} bytes
Total Size: ${combinedData.length} bytes
Binary Layout:
  - Bytes 0-${dataTL.length - 1}: Top-Left (TL) quadrant
  - Bytes ${dataTL.length}-${dataTL.length + dataTR.length - 1}: Top-Right (TR) quadrant
  - Bytes ${dataTL.length + dataTR.length}-${dataTL.length + dataTR.length + dataBL.length - 1}: Bottom-Left (BL) quadrant
  - Bytes ${dataTL.length + dataTR.length + dataBL.length}-${combinedData.length - 1}: Bottom-Right (BR) quadrant
`;

    return { binaryData: combinedData, metadata };
};

// Helper function for circular shift (mimics Python's deque.rotate)
const applyCircularShift = <T,>(arr: T[], shift: number): T[] => {
    if (shift === 0 || arr.length === 0) return arr;

    const len = arr.length;
    // Normalize shift to be within array bounds
    const normalizedShift = ((shift % len) + len) % len;

    // Rotate: positive shift moves elements to the right
    return [...arr.slice(-normalizedShift), ...arr.slice(0, -normalizedShift)];
};
