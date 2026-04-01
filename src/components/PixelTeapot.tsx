const PixelTeapot = () => {
  return (
    <div className="teapot-bounce inline-block">
      <svg width="128" height="128" viewBox="0 0 16 16" className="[image-rendering:pixelated]">
        {/* Lid */}
        <rect x="6" y="1" width="4" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="5" y="2" width="6" height="1" fill="hsl(var(--win95-dark))" />
        {/* Steam */}
        <rect x="7" y="0" width="1" height="1" fill="hsl(var(--muted))" opacity="0.6" />
        <rect x="9" y="0" width="1" height="1" fill="hsl(var(--muted))" opacity="0.4" />
        {/* Body */}
        <rect x="3" y="3" width="10" height="1" fill="hsl(var(--teapot-amber))" />
        <rect x="2" y="4" width="12" height="5" fill="hsl(var(--teapot-amber))" />
        <rect x="3" y="9" width="10" height="1" fill="hsl(var(--teapot-amber))" />
        <rect x="4" y="10" width="8" height="1" fill="hsl(var(--win95-dark))" />
        {/* Spout */}
        <rect x="14" y="4" width="1" height="1" fill="hsl(var(--teapot-amber))" />
        <rect x="15" y="3" width="1" height="1" fill="hsl(var(--teapot-amber))" />
        <rect x="14" y="5" width="1" height="1" fill="hsl(var(--teapot-amber))" />
        {/* Handle */}
        <rect x="1" y="4" width="1" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="0" y="5" width="1" height="3" fill="hsl(var(--win95-darker))" />
        <rect x="1" y="8" width="1" height="1" fill="hsl(var(--win95-darker))" />
        {/* Face - angry eyes */}
        <rect x="5" y="5" width="2" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="9" y="5" width="2" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="5" y="6" width="1" height="1" fill="hsl(var(--destructive))" />
        <rect x="10" y="6" width="1" height="1" fill="hsl(var(--destructive))" />
        {/* Smirk */}
        <rect x="6" y="8" width="1" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="7" y="7" width="2" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="9" y="8" width="1" height="1" fill="hsl(var(--win95-darker))" />
        {/* Feet */}
        <rect x="4" y="11" width="2" height="1" fill="hsl(var(--win95-darker))" />
        <rect x="10" y="11" width="2" height="1" fill="hsl(var(--win95-darker))" />
      </svg>
    </div>
  );
};

export default PixelTeapot;
