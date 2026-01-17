import React, { forwardRef } from 'react';

const FloatingLetters = forwardRef((props, ref) => {
  const letters = "CELESTIAL".split("");

  return (
    <div 
      ref={ref} 
      className="floating-letters-container fixed inset-0 z-[5] pointer-events-none opacity-0"
    >
      {letters.map((char, i) => (
        <span
          key={i}
          className={`floating-char absolute cinzel text-white/10 text-[15vw] font-bold select-none`}
          style={{
            left: `${Math.random() * 80 + 10}%`,
            top: `${Math.random() * 80 + 10}%`,
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
});

export default FloatingLetters;