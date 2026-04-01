import { useState, useEffect, useCallback } from 'react';
import { Skull, CheckSquare, Trash2, AlertTriangle, Coffee } from 'lucide-react';
import MinesweeperGame from '@/components/MinesweeperGame';
import TeapotError from '@/components/TeapotError';
import FleeingButton from '@/components/FleeingButton';
import PixelTeapot from '@/components/PixelTeapot';
import { getDemotivationalQuote } from '@/lib/demotivation';
import { fireConfetti } from '@/lib/confetti';

interface Task {
  id: string;
  text: string;
  quote: string;
  completed: boolean;
  failureCount: number;
}

interface AppState {
  tasks: Task[];
  shameCounter: number;
  activeGameTaskId: string | null;
}

const STORAGE_KEY = 'htcpcp-proof-of-work';
const GAME_ACTIVE_KEY = 'htcpcp-game-active';

function loadState(): AppState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return { tasks: [], shameCounter: 0, activeGameTaskId: null };
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const Index = () => {
  const [state, setState] = useState<AppState>(loadState);
  const [inputValue, setInputValue] = useState('');
  const [showMinesweeper, setShowMinesweeper] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [showTeapot, setShowTeapot] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [redFlash, setRedFlash] = useState(false);

  // Check for refresh-during-game punishment
  useEffect(() => {
    const wasPlaying = localStorage.getItem(GAME_ACTIVE_KEY);
    if (wasPlaying) {
      localStorage.removeItem(GAME_ACTIVE_KEY);
      // Refresh during game = mine hit! Trigger hydra on that task
      const taskId = wasPlaying;
      setState(prev => {
        const task = prev.tasks.find(t => t.id === taskId);
        if (!task) return prev;
        return applyHydra(prev, taskId);
      });
      triggerLossEffects();
    }
  }, []);

  // Save state on change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Track active game for refresh detection
  useEffect(() => {
    if (showMinesweeper && activeTaskId) {
      localStorage.setItem(GAME_ACTIVE_KEY, activeTaskId);
    } else {
      localStorage.removeItem(GAME_ACTIVE_KEY);
    }
  }, [showMinesweeper, activeTaskId]);

  const triggerLossEffects = () => {
    setShaking(true);
    setRedFlash(true);
    setTimeout(() => setShaking(false), 600);
    setTimeout(() => setRedFlash(false), 800);
  };

  const applyHydra = (prevState: AppState, taskId: string): AppState => {
    const task = prevState.tasks.find(t => t.id === taskId);
    if (!task) return prevState;

    const duplicates: Task[] = Array.from({ length: 20 }, (_, i) => ({
      id: crypto.randomUUID(),
      text: `${task.text} - Failure #${prevState.shameCounter + i + 1}`,
      quote: getDemotivationalQuote(`${task.text} - Failure #${prevState.shameCounter + i + 1}`),
      completed: false,
      failureCount: 0,
    }));

    return {
      ...prevState,
      tasks: [...prevState.tasks, ...duplicates],
      shameCounter: prevState.shameCounter + 1,
    };
  };

  const addTask = useCallback(() => {
    if (!inputValue.trim()) return;
    const text = inputValue.trim();
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      quote: getDemotivationalQuote(text),
      completed: false,
      failureCount: 0,
    };
    setState(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
    setInputValue('');
  }, [inputValue]);

  const attemptComplete = (taskId: string) => {
    setActiveTaskId(taskId);
    setShowMinesweeper(true);
  };

  const handleWin = () => {
    fireConfetti();
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === activeTaskId ? { ...t, completed: true } : t
      ),
    }));
    setTimeout(() => {
      setShowMinesweeper(false);
      setActiveTaskId(null);
    }, 2000);
  };

  const handleLose = () => {
    triggerLossEffects();
    setState(prev => applyHydra(prev, activeTaskId!));
    setTimeout(() => {
      setShowMinesweeper(false);
      setActiveTaskId(null);
    }, 2000);
  };

  const handleAttemptClose = () => {
    setShowMinesweeper(false);
    setActiveTaskId(null);
    setShowTeapot(true);
  };

  const activeTasks = state.tasks.filter(t => !t.completed);
  const completedTasks = state.tasks.filter(t => t.completed);

  return (
    <div className={`min-h-screen bg-background ${shaking ? 'shake' : ''}`}>
      {/* Red flash overlay */}
      {redFlash && (
        <div className="fixed inset-0 bg-destructive pointer-events-none z-[99999] red-flash" />
      )}

      {/* Main window */}
      <div className="max-w-3xl mx-auto p-4 mt-4">
        {/* Window chrome */}
        <div className="win95-raised bg-background">
          {/* Title bar */}
          <div className="win95-titlebar px-3 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coffee size={14} />
              <span className="font-display text-lg">PROOF OF WORK — The Anti-Productivity Engine</span>
            </div>
            <div className="flex gap-1">
              <div className="win95-raised bg-background px-1.5 py-0 text-foreground text-xs">_</div>
              <div className="win95-raised bg-background px-1.5 py-0 text-foreground text-xs">□</div>
              <div className="win95-raised bg-background px-1.5 py-0 text-foreground text-xs">✕</div>
            </div>
          </div>

          {/* Menu bar */}
          <div className="flex gap-4 px-3 py-1 border-b border-border text-xs font-system">
            <span className="underline">F</span><span>ile</span>
            <span className="underline">E</span><span>dit</span>
            <span className="underline">S</span><span>uffer</span>
            <span className="underline">H</span><span>TPC<span className="underline">P</span></span>
          </div>

          {/* Shame counter */}
          <div className="flex items-center justify-between px-3 py-2 bg-secondary border-b border-border">
            <div className="flex items-center gap-2 text-xs font-system">
              <Skull size={14} className="text-destructive" />
              <span>Global Shame Counter:</span>
              <span className="font-display text-lg text-destructive">{state.shameCounter}</span>
            </div>
            <div className="text-xs text-muted-foreground font-system">
              Tasks: {activeTasks.length} pending · {completedTasks.length} escaped
            </div>
          </div>

          {/* Input area */}
          <div className="flex items-center gap-2 p-3 border-b border-border">
            <div className="win95-sunken flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addTask()}
                placeholder="Enter a task you'll never complete..."
                className="w-full bg-input px-2 py-1.5 text-sm font-system outline-none text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="relative h-10 flex items-center" style={{ minWidth: 120 }}>
              <FleeingButton onClick={addTask} disabled={!inputValue.trim()} />
            </div>
          </div>

          {/* Task list */}
          <div className="p-2 min-h-[300px] max-h-[60vh] overflow-y-auto">
            {activeTasks.length === 0 && completedTasks.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 gap-4">
                <PixelTeapot />
                <p className="font-display text-xl text-muted-foreground">No tasks yet.</p>
                <p className="text-xs text-muted-foreground font-system">Add one above. We dare you.</p>
              </div>
            )}

            {activeTasks.map(task => (
              <div key={task.id} className="win95-raised bg-background p-2 mb-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <AlertTriangle size={14} className="text-teapot-amber shrink-0" />
                    <span className="text-sm font-system truncate">{task.text}</span>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => attemptComplete(task.id)}
                      className="win95-raised bg-background px-2 py-0.5 text-xs font-system hover:bg-secondary active:win95-sunken flex items-center gap-1"
                    >
                      <CheckSquare size={12} />
                      Complete
                    </button>
                  </div>
                </div>
                {/* Demotivational quote */}
                <div className="mt-1 ml-6 text-xs text-muted-foreground italic font-system leading-snug">
                  🔮 Gemini says: "{task.quote}"
                </div>
              </div>
            ))}

            {completedTasks.length > 0 && (
              <div className="mt-3 border-t border-border pt-2">
                <p className="text-xs text-muted-foreground font-system mb-1 px-1">
                  ✨ Miraculously Completed ({completedTasks.length})
                </p>
                {completedTasks.map(task => (
                  <div key={task.id} className="win95-sunken bg-secondary p-2 mb-1 flex items-center gap-2 opacity-60">
                    <CheckSquare size={14} className="text-success-green" />
                    <span className="text-sm font-system line-through">{task.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Status bar */}
          <div className="win95-sunken mx-1 mb-1 px-2 py-1 text-xs font-system text-muted-foreground flex justify-between">
            <span>X-Brewing-Protocol: HTCPCP/1.0</span>
            <span>RFC 2324 Compliant ☕</span>
          </div>
        </div>
      </div>

      {/* Minesweeper modal */}
      {showMinesweeper && activeTaskId && (
        <MinesweeperGame
          taskName={state.tasks.find(t => t.id === activeTaskId)?.text || ''}
          onWin={handleWin}
          onLose={handleLose}
          onAttemptClose={handleAttemptClose}
        />
      )}

      {/* 418 Teapot */}
      {showTeapot && (
        <TeapotError onDismiss={() => setShowTeapot(false)} />
      )}
    </div>
  );
};

export default Index;
