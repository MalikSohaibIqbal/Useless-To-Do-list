export type CellState = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  adjacentMines: number;
};

export type GameState = 'idle' | 'playing' | 'won' | 'lost';

export const ROWS = 16;
export const COLS = 30;
export const MINES = 99;

export function createEmptyGrid(): CellState[][] {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      adjacentMines: 0,
    }))
  );
}

export function placeMines(grid: CellState[][], firstRow: number, firstCol: number): CellState[][] {
  const newGrid = grid.map(row => row.map(cell => ({ ...cell })));
  let placed = 0;

  while (placed < MINES) {
    const r = Math.floor(Math.random() * ROWS);
    const c = Math.floor(Math.random() * COLS);
    // Don't place on first click or its neighbors
    if (Math.abs(r - firstRow) <= 1 && Math.abs(c - firstCol) <= 1) continue;
    if (newGrid[r][c].isMine) continue;
    newGrid[r][c].isMine = true;
    placed++;
  }

  // Calculate adjacent counts
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (newGrid[r][c].isMine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && newGrid[nr][nc].isMine) {
            count++;
          }
        }
      }
      newGrid[r][c].adjacentMines = count;
    }
  }

  return newGrid;
}

export function revealCell(grid: CellState[][], row: number, col: number): CellState[][] {
  const newGrid = grid.map(r => r.map(c => ({ ...c })));
  const stack: [number, number][] = [[row, col]];

  while (stack.length > 0) {
    const [r, c] = stack.pop()!;
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
    if (newGrid[r][c].isRevealed || newGrid[r][c].isFlagged) continue;

    newGrid[r][c].isRevealed = true;

    if (newGrid[r][c].adjacentMines === 0 && !newGrid[r][c].isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          stack.push([r + dr, c + dc]);
        }
      }
    }
  }

  return newGrid;
}

export function revealAll(grid: CellState[][]): CellState[][] {
  return grid.map(row => row.map(cell => ({ ...cell, isRevealed: true })));
}

export function toggleFlag(grid: CellState[][], row: number, col: number): CellState[][] {
  if (grid[row][col].isRevealed) return grid;
  const newGrid = grid.map(r => r.map(c => ({ ...c })));
  newGrid[row][col].isFlagged = !newGrid[row][col].isFlagged;
  return newGrid;
}

export function checkWin(grid: CellState[][]): boolean {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!grid[r][c].isMine && !grid[r][c].isRevealed) return false;
    }
  }
  return true;
}

export function countFlags(grid: CellState[][]): number {
  let count = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell.isFlagged) count++;
    }
  }
  return count;
}
