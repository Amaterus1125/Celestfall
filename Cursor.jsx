import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Cursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    
    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.12,
        ease: "power2.out"
      });

      createParticle(e.clientX, e.clientY);
    };

    const createParticle = (x, y) => {
      const particle = document.createElement('div');
      particle.className =
        "fixed w-1.5 h-1.5 rounded-full pointer-events-none z-[9999]";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.background = "white";
      particle.style.boxShadow = "0 0 12px rgba(255,255,255,0.8)";
      particle.style.opacity = "0.8";

      document.body.appendChild(particle);

      gsap.to(particle, {
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 30,
        opacity: 0,
        scale: 0,
        duration: 0.5,
        ease: "power1.out",
        onComplete: () => particle.remove()
      });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }
      `}</style>

      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[10000]
                   -translate-x-1/2 -translate-y-1/2"
      >
        {/* White Glowing Orb */}
        <div
          className="w-4 h-4 rounded-full"
          style={{
            background: "white",
            boxShadow: `
              0 0 8px rgba(255,255,255,0.9),
              0 0 20px rgba(255,255,255,0.6),
              0 0 40px rgba(255,255,255,0.35)
            `
          }}
        />
      </div>
    </>
  );
};

export default Cursor;
