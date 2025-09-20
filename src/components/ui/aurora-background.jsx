import React from 'react';

// CSS-only Aurora background wrapper compatible with Tailwind v4
// Uses the --animate-aurora keyframes defined in @theme inline
export function AuroraBackground({ children }) {
  return (
    <div className="relative min-h-screen w-full">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          // Bright aurora layers for visibility
          backgroundImage:
            'radial-gradient(1200px 700px at 20% -20%, rgba(0, 164, 255, 0.38), transparent 55%), '
            + 'radial-gradient(1000px 600px at 80% 15%, rgba(255, 100, 200, 0.32), transparent 55%), '
            + 'radial-gradient(900px 500px at 50% 110%, rgba(255, 255, 160, 0.18), transparent 55%)',
          backgroundRepeat: 'no-repeat, no-repeat, no-repeat',
          backgroundSize: '300% 220%, 300% 220%, 300% 220%',
          mixBlendMode: 'screen',
          animation: 'aurora 60s linear infinite'
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default AuroraBackground;


