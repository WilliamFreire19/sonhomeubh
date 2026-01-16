import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://placehold.co/1200x400/8B5A2B/FFFFFF?text=Confeitaria+Artesanal" 
          alt="Banner Confeitaria" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="animate-fade-in-up">
          <h2 className="font-script text-5xl md:text-7xl text-white mb-2 drop-shadow-md">
            Sonho Meu Confeitaria
          </h2>
          <div className="h-1 w-24 bg-pastel-pink mx-auto mb-4 rounded-full"></div>
          <p className="font-heading text-lg md:text-2xl text-cream/90 tracking-wider uppercase">
            Transformando açúcar em afeto
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;