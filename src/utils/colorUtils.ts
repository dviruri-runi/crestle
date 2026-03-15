// Convert hex to RGB
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return { r: 0, g: 0, b: 0 };
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

// Calculate color distance (Euclidean in RGB space)
export function colorDistance(hex1: string, hex2: string): number {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  return Math.sqrt(
    (c1.r - c2.r) ** 2 +
    (c1.g - c2.g) ** 2 +
    (c1.b - c2.b) ** 2
  );
}

// Check if two colors are "close enough" to be considered matching
// Threshold of 80 allows for slight variations (e.g., different shades of blue)
export function colorsMatch(hex1: string, hex2: string, threshold = 80): boolean {
  return colorDistance(hex1, hex2) < threshold;
}

// Get unique colors from a grid
export function getUniqueColors(grid: string[][]): string[] {
  const colorSet = new Set<string>();
  for (const row of grid) {
    for (const cell of row) {
      colorSet.add(cell);
    }
  }
  return Array.from(colorSet);
}

// Find which colors from the guess appear in the target
export function findMatchingColors(
  guessGrid: string[][],
  targetGrid: string[][],
  threshold = 80
): { matching: string[]; missing: string[] } {
  const guessColors = getUniqueColors(guessGrid);
  const targetColors = getUniqueColors(targetGrid);

  const matching: string[] = [];
  const matchedTargetColors = new Set<string>();

  for (const gc of guessColors) {
    for (const tc of targetColors) {
      if (colorsMatch(gc, tc, threshold) && !matchedTargetColors.has(tc)) {
        matching.push(gc);
        matchedTargetColors.add(tc);
        break;
      }
    }
  }

  const missing = targetColors.filter((tc) => !matchedTargetColors.has(tc));

  return { matching, missing };
}

// Determine which cells in the target should be revealed
// A cell is revealed if the guessed team has a matching color in that position
export function computeRevealedCells(
  guessGrid: string[][],
  targetGrid: string[][],
  threshold = 80
): boolean[][] {
  const rows = targetGrid.length;
  const cols = targetGrid[0].length;
  const revealed: boolean[][] = [];

  for (let r = 0; r < rows; r++) {
    revealed[r] = [];
    for (let c = 0; c < cols; c++) {
      revealed[r][c] = colorsMatch(guessGrid[r][c], targetGrid[r][c], threshold);
    }
  }

  return revealed;
}

// Merge two revealed grids (OR operation)
export function mergeRevealedGrids(
  grid1: boolean[][],
  grid2: boolean[][]
): boolean[][] {
  const rows = grid1.length;
  const cols = grid1[0].length;
  const merged: boolean[][] = [];

  for (let r = 0; r < rows; r++) {
    merged[r] = [];
    for (let c = 0; c < cols; c++) {
      merged[r][c] = grid1[r][c] || grid2[r][c];
    }
  }

  return merged;
}

// Count revealed cells
export function countRevealed(grid: boolean[][]): number {
  let count = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell) count++;
    }
  }
  return count;
}
