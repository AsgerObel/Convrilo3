import React from 'react';

// Simple radial glow background wrapper for a page or section
// Usage: <RadialGlowBackground><main>...</main></RadialGlowBackground>
function RadialGlowBackground({ children }) {
  return (
    <div className="relative min-h-screen w-full">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage: 'radial-gradient(circle 500px at 50% 200px, #3e3e3e, transparent)'
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default RadialGlowBackground;


