import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CARDS = [
  {
    id: "car",
    vol: "Artifact I",
    title: "LORE BOOK",
    text: `"This section exists for orientation, not answers. Clicking here will take you to the Basic Lore and instructions, which should be read before beginning the journey.
"`,
    button: "THE LORE",
    link: "/lorebook.html", 
  },
  {
    id: "story",
    vol: "Record II",
    title: "THE ENDING EXPLAINED",
    text: `"Celestfall is not a story meant to be understood by reading ahead. If you have not completed the journey, turn back now."`,
    button: "UNDERSTAND",
    link: "/endings.html", 
  },
  {
    id: "lore",
    vol: "Codex III",
    title: "ABOUT SECTION",
    text: `"This section is not part of the myth, it is a step outside of it. The intent behind Celestfall is explained here."`,
    button: "ABOUT",
    link: "/about.html", 
  },
];

const Carousel = React.forwardRef(({ index, setIndex }, ref) => {
  const paginate = (dir) => {
    setIndex((prev) => (prev + dir + CARDS.length) % CARDS.length);
  };

  //ROBUST NAVIGATION HANDLER
  const handleNavigate = (e, path) => {
    e.preventDefault(); // Stop default link behavior
    e.stopPropagation(); // Stop bubbling to parent
    // Force browser to load the file from the root
    window.location.assign(window.location.origin + path);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const card = CARDS[index];

  return (
    <div
      ref={ref}
      
      className="absolute inset-0 flex flex-col items-center justify-center opacity-0 z-[60] px-4"
      style={{ isolation: "isolate", pointerEvents: "auto" }}
      onClick={(e) => e.stopPropagation()} 
    >
      <div className="relative w-full max-w-[450px] aspect-[4/5] flex items-center justify-center">

        {/* LEFT ARROW */}
        <button
          onClick={(e) => { e.stopPropagation(); paginate(-1); }}
          className="absolute -left-16 md:-left-24 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#ffe082]/40 bg-black/70 flex items-center justify-center text-[#ffe082] hover:scale-110 transition"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        {/* RIGHT ARROW */}
        <button
          onClick={(e) => { e.stopPropagation(); paginate(1); }}
          className="absolute -right-16 md:-right-24 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#ffe082]/40 bg-black/70 flex items-center justify-center text-[#ffe082] hover:scale-110 transition"
        >
          <ChevronRight className="w-7 h-7" />
        </button>

        {/* CARD */}
        <AnimatePresence mode="wait">
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -20 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center text-center backdrop-blur-3xl border border-[#ffe082]/25 bg-gradient-to-b from-white/[0.08] to-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[9px] tracking-[0.5em] text-[#ffe082]/60 uppercase mb-4 font-bold">
              {card.vol}
            </span>

            <h2 className="cinzel text-3xl md:text-4xl text-[#ffe082] mb-5 tracking-wide">
              {card.title}
            </h2>

            <p className="fondamento italic text-gray-300 text-sm md:text-lg leading-relaxed font-light mb-8">
              {card.text}
            </p>

            {/* ACTION BUTTON */}
            <button
              onClick={(e) => handleNavigate(e, card.link)}
              className="mt-auto px-10 py-3 text-xs tracking-[0.35em] uppercase border border-[#ffe082] text-[#ffe082] hover:bg-[#ffe082] hover:text-black hover:shadow-[0_0_30px_#ffe082] transition-all duration-500 cursor-pointer z-50"
            >
              {card.button}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DOTS */}
      <div className="flex gap-4 mt-6 z-50" onClick={(e) => e.stopPropagation()}>
        {CARDS.map((c, i) => (
          <button
            key={c.id}
            onClick={(e) => { e.stopPropagation(); setIndex(i); }}
            className={`h-2 rounded-full transition-all duration-500 ${i === index ? "bg-[#ffe082] w-8 shadow-[0_0_12px_#ffe082]" : "bg-[#ffe082]/25 w-2"}`}
          />
        ))}
      </div>
    </div>
  );
});

export default Carousel;