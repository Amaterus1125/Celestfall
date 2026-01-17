import React, { useLayoutEffect, useState, useRef } from "react";
import gsap from "gsap";

const Hero = React.forwardRef((props, ref) => {
  const title = "CELESTFALL";
  const moonRef = useRef(null);
  const [activeIndices, setActiveIndices] = useState(new Set());

  useLayoutEffect(() => {
    /* Hero moon rotation (scoped ONLY to hero) */
    gsap.to(moonRef.current, {
      rotation: -360,
      duration: 200,
      repeat: -1,
      ease: "none",
    });

    const handleKeyDown = (e) => {
      // prevent triggering while typing in inputs
      if (
        e.target.tagName === "INPUT" ||
        e.target.tagName === "TEXTAREA"
      ) return;

      const key = e.key.toUpperCase();
      const indices = [];

      title.split("").forEach((char, i) => {
        if (char === key) indices.push(i);
      });

      if (!indices.length) return;

      indices.forEach((idx) => {
        setActiveIndices((prev) => {
          const next = new Set(prev);
          next.add(idx);
          return next;
        });

        setTimeout(() => {
          setActiveIndices((prev) => {
            const next = new Set(prev);
            next.delete(idx);
            return next;
          });
        }, 600);
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      ref={ref}
      className="relative z-20 text-center select-none pointer-events-none flex flex-col items-center justify-center"
    >
      <p className="hero-sub opacity-0 fondamento italic tracking-[0.8em] text-[#b0c4de] mb-12 text-sm">
        When Perfection Learned How to Break
      </p>

      <h1 className="cinzel text-7xl md:text-9xl font-black tracking-[0.25em] flex justify-center relative">
        {title.split("").map((char, i) => {
          const isEdge = i === 0 || i === title.length - 1;
          const isActive = activeIndices.has(i);

          return (
            <span
              key={i}
              className={`char opacity-0 inline-block transform
                ${
                  isEdge
                    ? "char-gold-glow"
                    : "bg-gradient-to-b from-white via-[#b0c4de] to-[#708090] bg-clip-text text-transparent"
                }
                ${isActive ? "char-glow" : "transition-all duration-700"}
              `}
              style={{
                zIndex: isActive ? 50 : 1,
              }}
            >
              {char}
            </span>
          );
        })}

        {/* HERO MOON — isolated from footer moon */}
        <div className="moon-container absolute inset-0 flex items-center justify-center pointer-events-none">
          <img
            ref={moonRef}
            src="/moon.png"
            alt="Moon"
            className="hero-moon w-[38vw] max-w-[520px] opacity-60 object-contain"
          />
        </div>
      </h1>
    </div>
  );
});

export default Hero;
