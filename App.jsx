import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Background from "./components/Background";
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import Cursor from "./components/Cursor";





gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const carouselRef = useRef(null);
  const sunHoverTl = useRef(null); // Ref to handle continuous sun glow

  /* CAROUSEL NAVii LOGIC  */
  const nextSlide = () => setIndex((prev) => (prev + 1) % 3);
  const prevSlide = () => setIndex((prev) => (prev - 1 + 3) % 3);

  /*  REDIRECT FUNCTION  */
  const handleAscendRedirect = () => {
    // Redirects to ascend.html located in the public folder
    window.location.href = "/ascend.html";
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      
      /*  INTRO */
      gsap.to(".hero-sub", { opacity: 1, duration: 2 });
      gsap.fromTo(".char",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 1.4, ease: "power3.out" }
      );


         /* ---------- SCROLL HINT (GOLDEN) ---------- */
const scrollHint = window.__scrollHint;

if (scrollHint) {
  gsap.fromTo(
    scrollHint,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 1.8,
      delay: 1.2,
      ease: "power2.out",
    }
  );

  // Gentle golden breathing glow
  gsap.to(scrollHint, {
    filter: "drop-shadow(0 0 25px rgba(255,215,0,0.8))",
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Hide once scrolling starts
  ScrollTrigger.create({
    trigger: containerRef.current,
    start: "top+=100 top",
    once: true,
    onEnter: () => {
      gsap.to(scrollHint, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.in",
      });
    },
  });
}





      /*  ROTATIONS*/
      gsap.set([".big-moon-img", ".earth-img", ".sun-img"], { force3D: true });
      gsap.to(".big-moon-img", { rotation: "+=360", duration: 140, repeat: -1, ease: "none" });
      gsap.to(".earth-img", { rotation: "+=360", duration: 170, repeat: -1, ease: "none" });
      gsap.to(".sun-img", { rotation: "+=360", duration: 220, repeat: -1, ease: "none" });

      /*  SUN GLOW PULSE (IDLE) */
      gsap.timeline({ repeat: -1, yoyo: true })
        .to(".sun-glow-layer", { scale: 1.08, opacity: 0.55, duration: 6, ease: "sine.inOut" })
        .to(".sun-glow-layer", { scale: 1, opacity: 0.35, duration: 6, ease: "sine.inOut" });

      /*  SCROLL STORY  */
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 2.2,
          anticipatePin: 1,
          fastScrollEnd: true,
        },
      });

      mainTl
        .to(heroRef.current, { opacity: 0, y: -120, scale: 0.9, duration: 1.4 })
        // Added explicit pointer-events to ensure carousel is clickable when visible
       .to(carouselRef.current, {
  opacity: 1,
  scale: 1,
  y: 0,
  duration: 1.8,
}, "<")

.to(carouselRef.current, {
  y: -1200,
  opacity: 0,
  duration: 2,
  delay: 0.6,
})


.to(carouselRef.current, {
  opacity: 1,
  scale: 1,
  y: 0,
  duration: 1.8,
  onStart: () => {
    carouselRef.current.style.pointerEvents = "auto";
  }
}, "<")




        
        /*  MOON (Silver Pop)  */
        .addLabel("moonReveal")
        .to(".final-section", { opacity: 1, pointerEvents: "auto", duration: 1 }, "moonReveal")
        .fromTo(".big-moon-wrapper", 
          { x: "-120%", rotate: -30, scale: 0.5 }, 
          { x: "-5%", rotate: 0, scale: 1, duration: 4, ease: "elastic.out(1, 0.75)" }, "moonReveal")
        .fromTo(".final-card", 
          { x: "120%", opacity: 0, scale: 0.8 }, 
          { x: "0%", opacity: 1, scale: 1, duration: 3.6, ease: "expo.out" }, "moonReveal+=0.4")
        .to(".final-card .edge-glow", { opacity: 1, duration: 1 }, "moonReveal+=2")

        /* EARTH (Blue Pop) */
        .addLabel("transitionToEarth")
        .to(".big-moon-wrapper", { x: "-140%", y: "-60%", opacity: 0, pointerEvents: "none", duration: 3 }, "transitionToEarth")
        .to(".final-card", { x: "140%", opacity: 0, pointerEvents: "none", duration: 2 }, "transitionToEarth")
        .to(".earth-section", { opacity: 1, pointerEvents: "auto", duration: 1 }, "transitionToEarth+=0.6")
        .fromTo(".earth-wrapper", 
          { x: "120%", y: "60%", rotate: 30, scale: 0.5 }, 
          { x: "5%", y: "0%", rotate: 0, scale: 1, duration: 5, ease: "elastic.out(1, 0.75)" }, "transitionToEarth+=0.3")
        .fromTo(".earth-card", 
          { x: "-120%", opacity: 0, scale: 0.8 }, 
          { x: "0%", opacity: 1, scale: 1, duration: 3.6, ease: "expo.out" }, "transitionToEarth+=0.9")
        .to(".earth-card .edge-glow", { opacity: 1, duration: 1 }, "transitionToEarth+=2")

        /* SUN  */
        .addLabel("transitionToSun")
        .to(".earth-wrapper", { scale: 1.8, opacity: 0, y: "60%", pointerEvents: "none", duration: 3, ease: "power2.in" }, "transitionToSun")
        .to(".earth-card", { x: "-160%", opacity: 0, pointerEvents: "none", duration: 2.5 }, "transitionToSun")
        .to(".sun-section", { opacity: 1, pointerEvents: "auto", duration: 2 }, "transitionToSun+=1")
        .fromTo(".sun-main-container",
          { scale: 0.25, opacity: 0, y: 200, filter: "blur(40px)" },
          { scale: 1, opacity: 1, y: -40, filter: "blur(0px)", duration: 6, ease: "expo.out" }, "transitionToSun+=0.6")
        .fromTo(".cryptic-container",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 2.5 }, "transitionToSun+=3.5");

      /* SMOOTH CELESTIAL HOVER */
      const planets = [
        { wrapper: ".big-moon-wrapper", glow: "0 0 70px rgba(255, 255, 255, 0.5)", scale: 1.1 },
        { wrapper: ".earth-wrapper", glow: "0 0 70px rgba(59, 130, 246, 0.7)", scale: 1.1 },
        { wrapper: ".sun-main-container", glow: "0 0 140px rgba(255, 120, 0, 0.9)", scale: 1.05 }
      ];

      planets.forEach((p) => {
        const el = document.querySelector(p.wrapper);
        if (el) {
          el.addEventListener("mouseenter", () => {
            gsap.to(el, { scale: p.scale, filter: `drop-shadow(${p.glow})`, duration: 1, ease: "power2.out" });
            if (p.wrapper === ".sun-main-container") {
              sunHoverTl.current = gsap.timeline({ repeat: -1, yoyo: true })
                .to(".sun-glow-layer", { opacity: 1, scale: 1.25, duration: 0.8, ease: "sine.inOut" })
                .to(".sun-glow-layer", { opacity: 0.6, scale: 1.1, duration: 0.8, ease: "sine.inOut" });
            }
          });
          el.addEventListener("mouseleave", () => {
            gsap.to(el, { scale: 1, filter: "drop-shadow(0 0 0px transparent)", duration: 1, ease: "power2.inOut" });
            if (sunHoverTl.current) {
              sunHoverTl.current.kill();
              gsap.to(".sun-glow-layer", { opacity: 0.3, scale: 1, duration: 1 });
            }
          });
        }
      });

      /*  CARD HOVER LOGIC  */
      gsap.utils.toArray(".glow-card").forEach((card) => {
        const glow = card.querySelector(".edge-glow");
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.05, y: -16, duration: 0.8, ease: "power2.out" });
          gsap.to(glow, { opacity: 1, scale: 1.02, duration: 0.6 });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, y: 0, duration: 0.8, ease: "power2.out" });
          gsap.to(glow, { opacity: 0.7, scale: 1, duration: 0.6 });
        });
      });

      /*  MAGICAL CRYPTIC HOVER */
      const magicChars = document.querySelectorAll(".magic-char");
      magicChars.forEach((char) => {
        char.addEventListener("mouseenter", () => {
          gsap.to(char, {
            color: "#fff7ed",
            textShadow: "0 0 15px #fbbf24, 0 0 30px #f59e0b",
            scale: 1.2,
            duration: 0.3,
          });
        });
        char.addEventListener("mouseleave", () => {
          gsap.to(char, {
            color: "#d97706",
            textShadow: "0 0 0px transparent",
            scale: 1,
            duration: 0.6,
          });
        });
      });

    }, containerRef); 
    return () => ctx.revert(); 
  }, []);

  const renderMagicalText = (text) => {
    return text.split("").map((char, i) => (
      <span key={i} className="magic-char inline-block cursor-default select-none">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <main ref={containerRef} className="relative h-[1200vh] bg-[#030508]">
      <Cursor />
      <div className="fixed inset-0 flex items-center justify-center overflow-hidden">
        <Background />
        <Hero ref={heroRef} />

      {/* SCROLL HINT */}
<div
  ref={(el) => (window.__scrollHint = el)}
  className="
    absolute bottom-[12vh]
    left-1/2 -translate-x-1/2
    z-40
    pointer-events-none
    select-none
    opacity-0
  "
>
  <div className="flex flex-col items-center gap-2">
    <span
      className="
        cinzel
        text-[11px]
        tracking-[0.5em]
        uppercase
        text-[#ffd700]
        drop-shadow-[0_0_12px_rgba(255,215,0,0.6)]
      "
    >
      Keep Scrolling
    </span>

    <span
      className="
        text-[#ffd700]
        text-2xl
        drop-shadow-[0_0_18px_rgba(255,215,0,0.9)]
        animate-pulse
      "
    >
      ↓
    </span>
  </div>
</div>


        
        {/* Carousel arrows now work because functions are passed here */}
      <Carousel
  ref={carouselRef}
  index={index}
  setIndex={setIndex}
/>


        {/* MOON SECTION */}
        <div className="final-section absolute inset-0 opacity-0 pointer-events-none flex items-center justify-between px-[10vw] z-50">
          <div className="big-moon-wrapper w-[45vw] aspect-square flex items-center justify-center will-change-transform cursor-pointer pointer-events-auto">
            <img src="/moon.png" className="big-moon-img w-full h-full object-contain" alt="Moon" />
          </div>
          <div className="glow-card final-card w-[32vw] max-w-[480px] bg-black/40 backdrop-blur-3xl border border-white/20 p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden will-change-transform">
            <div className="edge-glow absolute inset-0 rounded-[2.5rem] opacity-0 transition-opacity duration-500" 
                  style={{ boxShadow: "inset 0 0 40px rgba(200,200,200,0.3), 0 0 50px rgba(255,255,255,0.2)" }} />
            
            <span className="cinzel text-gray-300 text-[10px] tracking-[0.6em] uppercase block mb-6 text-center">Finality</span>
            <h2 className="cinzel text-4xl text-white mb-8 text-center uppercase tracking-tight">The Triarch MOON</h2>
            <p className="fondamento text-gray-300 text-xl italic text-center">"The Moon is memory given form. It never shines on its own, only reflects what it is shown and in that reflection, meaning bends. Visually, it appears smooth but incomplete, mirrored surfaces broken by soft fractures and pale light, as if it is constantly rearranging itself. The Moon represents remembrance, illusion, and interpretation. It keeps what should have faded and repeats what should have ended. Through the Moon, perfection lingers and corruption learns how to persist."</p>
          </div>
        </div>

        {/* EARTH SECTION */}
        <div className="earth-section absolute inset-0 opacity-0 pointer-events-none flex flex-row-reverse items-center justify-between px-[10vw] z-50">
          <div className="earth-wrapper w-[45vw] aspect-square flex items-center justify-center will-change-transform cursor-pointer pointer-events-auto">
            <img src="/earth.png" className="earth-img w-full h-full object-contain" alt="Earth" />
          </div>
          <div className="glow-card earth-card w-[32vw] max-w-[480px] bg-black/40 backdrop-blur-3xl border border-blue-500/20 p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden will-change-transform">
            <div className="edge-glow absolute inset-0 rounded-[2.5rem] opacity-0 transition-opacity duration-500" 
                  style={{ boxShadow: "inset 0 0 40px rgba(59,130,246,0.4), 0 0 50px rgba(30,64,175,0.3)" }} />

            <span className="cinzel text-blue-400 text-[10px] tracking-[0.6em] uppercase block mb-6 text-center">Continuum</span>
            <h2 className="cinzel text-4xl text-white mb-8 text-center uppercase tracking-tight">The Triarch EARTH</h2>
            <p className="fondamento text-gray-300 text-xl italic text-center">"The Earth is the bearer. It does not choose power; it contains it. Where the Sun acts and the Moon remembers, the Earth holds the weight of consequence. Its form is dense and scarred, layered with cracks, glyphs, and sedimented memory, like a relic that has been touched too many times. The Earth represents order, structure, and law the quiet force that gives reality its shape. Yet it also shows that when order becomes absolute, it fractures under its own burden."</p>
          </div>
        </div>

        {/* SUN SECTION */}
        <div className="sun-section absolute inset-0 opacity-0 pointer-events-none flex flex-col items-center justify-center z-50">
          <div className="sun-main-container relative w-[85vh] h-[85vh] flex items-center justify-center will-change-transform cursor-pointer pointer-events-auto">
            <div className="sun-glow-layer absolute inset-0 bg-orange-600 rounded-full blur-[140px] opacity-30" />
            <div className="absolute w-[60%] h-[60%] bg-yellow-400 rounded-full blur-[100px] opacity-20" />
            <img src="/sun.png" className="sun-img w-full h-full drop-shadow-[0_0_80px_rgba(255,120,0,0.6)]" alt="Sun" />
            <button 
              onClick={handleAscendRedirect}
              className="group absolute w-40 h-40 rounded-full border border-orange-500/30 bg-black/80 backdrop-blur-2xl flex flex-col items-center justify-center transition-all duration-700 hover:scale-110 hover:shadow-[0_0_50px_rgba(255,120,0,0.5)] pointer-events-auto cursor-pointer"
            >
              <span className="cinzel text-gray-400 text-[9px] tracking-[0.5em] mb-1 group-hover:text-orange-400 transition-colors">COMMENCE</span>
              <span className="cinzel text-white text-sm tracking-[0.2em]">PATH</span>
            </button>
          </div>

          <div className="cryptic-container mt-[-20px] text-center pointer-events-auto select-none">
            <h3 className="cinzel text-[#d97706] text-xl md:text-2xl font-bold tracking-[0.4em] drop-shadow-2xl whitespace-nowrap">
              {renderMagicalText("ONLY THE ONE WHO WEAVES THE STARS SHALL CLAIM THE LIGHT")}
            </h3>
          </div>
        </div>

      </div>
    </main>
  );  
}