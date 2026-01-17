import React from "react";

const Footer = () => {
  return (
    <footer className="site-footer w-full flex flex-col items-center justify-center py-32 pointer-events-auto">
      <div className="w-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#ffe082]/30 to-transparent mb-8" />

      <div className="text-center px-6 max-w-4xl">
        <p className="cinzel text-[#ffe082] text-lg md:text-xl tracking-[0.2em] mb-6 opacity-75 italic leading-relaxed">
          "AS THE STARS FADE INTO THE RADIANCE OF ETERNITY,
          <br />
          THE VOID WHISPERS THE TRUTH WE ONCE KNEW."
        </p>

        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-8 h-[1px] bg-white/10" />
          <div className="w-2 h-2 rotate-45 border border-[#ffe082]/40" />
          <div className="w-8 h-[1px] bg-white/10" />
        </div>

        <div className="fondamento text-[#b0c4de]/40 text-[9px] tracking-[0.5em] uppercase">
          © 2025 CELESTFALL • ASCEND BEYOND THE HORIZON
        </div>
      </div>
    </footer>
  );
};

export default Footer;
