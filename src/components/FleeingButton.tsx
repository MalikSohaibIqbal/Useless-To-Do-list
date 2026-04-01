import { useState, useRef, useCallback } from 'react';
import { Plus } from 'lucide-react';

interface FleeingButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

const FleeingButton = ({ onClick, disabled }: FleeingButtonProps) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isAnxious, setIsAnxious] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fleeCount = useRef(0);

  const handleMouseEnter = useCallback(() => {
    if (disabled) return;
    fleeCount.current++;
    setIsAnxious(true);

    // Gets more erratic the more you chase it
    const intensity = Math.min(fleeCount.current * 15, 120);
    const newX = (Math.random() - 0.5) * intensity * 2;
    const newY = (Math.random() - 0.5) * intensity;

    setOffset({ x: newX, y: newY });
  }, [disabled]);

  const handleMouseLeave = useCallback(() => {
    setIsAnxious(false);
    // Slowly drift back
    setTimeout(() => {
      setOffset(prev => ({ x: prev.x * 0.5, y: prev.y * 0.5 }));
    }, 500);
  }, []);

  const handleClick = useCallback(() => {
    fleeCount.current = 0;
    setOffset({ x: 0, y: 0 });
    setIsAnxious(false);
    onClick();
  }, [onClick]);

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      disabled={disabled}
      className={`win95-raised bg-background px-4 py-1.5 font-system text-sm flex items-center gap-1.5 
        hover:bg-secondary active:win95-sunken transition-transform duration-150 
        ${isAnxious ? 'anxiety-wobble' : ''}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
      }}
    >
      <Plus size={14} />
      Add Task
    </button>
  );
};

export default FleeingButton;
