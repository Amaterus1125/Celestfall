import React from 'react';

const Background = React.forwardRef((props, ref) => {
  return (
    <>
      {/* Video Layer */}
      <video autoPlay muted loop playsinline className="absolute w-full h-full object-cover opacity-40 brightness-50 z-0">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-nebula-in-deep-space-31742-large.mp4" type="video/mp4" />
      </video>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_30%,#030508_100%)] z-10" />

      {/* Particle Vortex */}
      <div ref={ref} className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(120)].map((_, i) => (
          <div key={i} className="stardust" style={{
            '--rotation': `${Math.random() * 360}deg`,
            '--radius-start': `${300 + Math.random() * 1000}px`,
            '--radius-end': `${Math.random() * 150}px`,
            '--duration': `${5 + Math.random() * 8}s`,
            '--delay': `${Math.random() * -15}s`
          }} />
        ))}
      </div>
    </>
  );
});

export default Background;