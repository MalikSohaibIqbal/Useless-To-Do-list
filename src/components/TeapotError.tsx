import PixelTeapot from './PixelTeapot';
import { X } from 'lucide-react';

interface TeapotErrorProps {
  onDismiss: () => void;
}

const TEAPOT_TAUNTS = [
  "You thought you could escape? The protocol is clear.",
  "HTCPCP/1.0 does not recognize 'quitting' as a valid method.",
  "Error: Cannot brew coffee. I am, and always will be, a teapot.",
  "Your attempt to flee has been logged in the Shame Registry.",
  "The only way out is through. Through 99 mines, specifically.",
  "RFC 2324 Section 2.3.2: 'Cowardice is not a supported entity-body.'",
];

const TeapotError = ({ onDismiss }: TeapotErrorProps) => {
  const taunt = TEAPOT_TAUNTS[Math.floor(Math.random() * TEAPOT_TAUNTS.length)];

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-win95-blue">
      <div className="win95-raised bg-background p-1 max-w-lg w-full">
        {/* Title bar */}
        <div className="win95-titlebar px-2 py-1 flex items-center justify-between mb-1">
          <span className="text-lg">⚠ 418 - I'm a Teapot</span>
          <button
            onClick={onDismiss}
            className="win95-raised bg-background px-1.5 py-0 text-foreground text-xs hover:bg-secondary active:win95-sunken"
          >
            <X size={12} />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center gap-4 bg-background">
          <div className="text-center">
            <p className="font-display text-5xl text-destructive mb-2">418</p>
            <p className="font-display text-2xl">I'm a Teapot</p>
          </div>

          <PixelTeapot />

          <div className="win95-sunken bg-input p-3 text-sm text-center max-w-sm">
            <p className="font-system text-xs leading-relaxed">{taunt}</p>
          </div>

          <div className="text-xs text-muted-foreground font-system space-y-1 text-center">
            <p>X-Brewing-Protocol: HTCPCP/1.0</p>
            <p>Content-Type: message/coffeepot</p>
            <p>Accept-Additions: cream;1, sugar;2</p>
          </div>

          <button
            onClick={onDismiss}
            className="win95-raised bg-background px-6 py-1.5 text-sm font-system hover:bg-secondary active:win95-sunken"
          >
            Accept Shame & Return
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeapotError;
