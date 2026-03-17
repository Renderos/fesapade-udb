import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video de fondo */}
      <video 
        autoPlay 
        loop 
        muted 
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
      >
        <source src="@/sources/hero_video.mp4" type="video/mp4" />
        Tu navegador no soporta videos.
      </video>

      {/* Capa de superposición (Overlay) */}
      <div className="absolute z-10 w-full h-full bg-black/40" />

      {/* Contenido principal */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">
          Vive la Adrenalina
        </h1>
        <p className="mt-4 text-lg md:text-2xl max-w-2xl">
          Experimenta el salto en paracaídas más icónico del mundo.
        </p>
        <div className="mt-8 flex gap-4">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-8 rounded-full transition">
            RESERVAR AHORA
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-black font-bold py-3 px-8 rounded-full transition">
            VER PRECIOS
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;