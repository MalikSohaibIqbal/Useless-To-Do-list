import { useState, useCallback, useEffect } from 'react';
import { Bomb, Flag, Smile, Frown, Skull, Trophy } from 'lucide-react';
import {
  createEmptyGrid, placeMines, revealCell, revealAll,
  toggleFlag, checkWin, countFlags,
  type CellState, type GameState,
  ROWS, COLS, MINES,
} from '@/lib/minesweeper';

interface MinesweeperGameProps {
  onWin: () => void;
  onLose: () => void;
  onAttemptClose: () => void;
  taskName: string;
}

const MinesweeperGame = ({ onWin, onLose, onAttemptClose, taskName }: MinesweeperGameProps) => {
  const [grid, setGrid] = useState<CellState[][]>(createEmptyGrid());
  const [gameState, setGameState] = useState<GameState>('idle');
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsed, setElapsed] = useState(0);

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState, startTime]);

  const handleClick = useCallback((row: number, col: number) => {
    if (gameState === 'won' || gameState === 'lost') return;
    if (grid[row][col].isFlagged || grid[row][col].isRevealed) return;

    let currentGrid = grid;

    if (gameState === 'idle') {
      currentGrid = placeMines(currentGrid, row, col);
      setStartTime(Date.now());
      setGameState('playing');
    }

    if (currentGrid[row][col].isMine) {
      setGrid(revealAll(currentGrid));
      setGameState('lost');
      onLose();
      return;
    }

    const newGrid = revealCell(currentGrid, row, col);
    setGrid(newGrid);

    if (checkWin(newGrid)) {
      setGameState('won');
      onWin();
    }
  }, [grid, gameState, onWin, onLose]);

  const handleRightClick = useCallback((e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameState === 'won' || gameState === 'lost') return;
    if (grid[row][col].isRevealed) return;
    setGrid(toggleFlag(grid, row, col));
  }, [grid, gameState]);

  const resetGame = () => {
    setGrid(createEmptyGrid());
    setGameState('idle');
    setElapsed(0);
  };

  const flags = countFlags(grid);
  const remaining = MINES - flags;

  const renderCell = (cell: CellState, row: number, col: number) => {
    const base = "mine-cell text-center ";

    if (!cell.isRevealed) {
      return (
        <div
          key={`${row}-${col}`}
          className={base + "win95-raised bg-background cursor-pointer hover:brightness-105"}
          onClick={() => handleClick(row, col)}
          onContextMenu={(e) => handleRightClick(e, row, col)}
        >
          {cell.isFlagged && <Flag size={14} className="text-destructive" />}
        </div>
      );
    }

    if (cell.isMine) {
      return (
        <div key={`${row}-${col}`} className={base + "bg-mine-red"}>
          <Bomb size={14} />
        </div>
      );
    }

    return (
      <div key={`${row}-${col}`} className={base + `win95-sunken bg-secondary mine-cell-${cell.adjacentMines}`}>
        {cell.adjacentMines > 0 ? cell.adjacentMines : ''}
      </div>
    );
  };

  const FaceIcon = gameState === 'lost' ? Skull : gameState === 'won' ? Trophy : gameState === 'playing' ? Smile : Frown;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-foreground/80">
      <div className="win95-raised bg-background p-1 max-w-fit">
        {/* Title bar */}
        <div className="win95-titlebar px-2 py-1 flex items-center justify-between mb-1">
          <span className="text-sm truncate max-w-[500px]">
            💣 PROOF OF WORK: Complete "{taskName}"
          </span>
          <button
            onClick={onAttemptClose}
            className="win95-raised bg-background px-1.5 py-0 text-foreground text-xs hover:bg-secondary"
          >
            ✕
          </button>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between px-2 py-1 mb-1">
          <div className="win95-sunken bg-foreground text-destructive font-display text-xl px-2 min-w-[3rem] text-center">
            {String(remaining).padStart(3, '0')}
          </div>
          <button
            onClick={resetGame}
            className="win95-raised bg-background p-1 hover:bg-secondary active:win95-sunken"
          >
            <FaceIcon size={20} className={gameState === 'lost' ? 'text-destructive' : gameState === 'won' ? 'text-success-green' : 'text-foreground'} />
          </button>
          <div className="win95-sunken bg-foreground text-destructive font-display text-xl px-2 min-w-[3rem] text-center">
            {String(elapsed).padStart(3, '0')}
          </div>
        </div>

        {/* Grid */}
        <div className="win95-sunken p-1 overflow-auto">
          <div
            className="grid gap-0"
            style={{
              gridTemplateColumns: `repeat(${COLS}, 24px)`,
              gridTemplateRows: `repeat(${ROWS}, 24px)`,
            }}
          >
            {grid.map((row, r) =>
              row.map((cell, c) => renderCell(cell, r, c))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-2 py-1 text-xs text-muted-foreground font-system text-center mt-1">
          {gameState === 'idle' && "Click any cell to begin your suffering. Right-click to flag."}
          {gameState === 'playing' && `${ROWS}×${COLS} grid · ${MINES} mines · Good luck (you'll need it)`}
          {gameState === 'lost' && "💀 BOOM. The Hydra awakens. Your task list grows."}
          {gameState === 'won' && "🏆 IMPOSSIBLE. You actually won. Task cleared."}
        </div>
      </div>
    </div>
  );
};

export default MinesweeperGame;
