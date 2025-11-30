export interface Frame {
    id: number;
    name: string;
    matrix: boolean[][];
}

export interface HardwareConfig {
    invertBits: boolean;
    invertPolarity: boolean;
    flipXAxis: boolean;
    flipYAxis: boolean;
    offsetY: number;
}

export interface MemoryConfig {
    loopSize: number;
    offset: number;
}
