import React, { useEffect, useState } from 'react';
import { Stripes } from './Stripes';
import { Globe, Star, Clock, MoveDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clientPos, setClientPos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Mouse movement handler for parallax and spotlight
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinates to -1 to 1 for parallax
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2, 
        y: (e.clientY / window.innerHeight - 0.5) * 2 
      });
      // Raw coordinates for spotlight mask
      setClientPos({ x: e.clientX, y: e.clientY });
    };

    // Live clock update
    const updateTime = () => {
        const now = new Date();
        setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'America/New_York' }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    const timer = setInterval(updateTime, 1000);
    updateTime(); // Initial call

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
    };
  }, []);

  return (
    <section className="relative w-full h-screen bg-brand-black text-white overflow-hidden flex flex-col p-6 md:p-8">
      
      {/* 0. Entrance Curtain */}
      <div 
        className={`absolute inset-0 bg-white z-50 pointer-events-none transition-transform duration-1000 ease-in-out ${isMounted ? '-translate-y-full' : 'translate-y-0'}`}
      ></div>

      {/* 1. Dynamic Background with Spotlight Reveal */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#0a0a0a]">
          {/* Base Layer: Grayscale, Darker, Blurred */}
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
            alt="Architecture Background Base" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale blur-[2px] scale-105 transition-transform duration-100 ease-out"
            style={{ transform: `scale(1.05) translate(${mousePos.x * 5}px, ${mousePos.y * 5}px)` }}
          />
          
          {/* Spotlight Layer: Full Color, Sharp, Revealed by Mask */}
          <div 
            className="absolute inset-0 w-full h-full"
            style={{
                maskImage: `radial-gradient(circle 400px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 70%)`,
                WebkitMaskImage: `radial-gradient(circle 400px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 70%)`
            }}
          >
             <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
                alt="Architecture Background Reveal" 
                className="absolute inset-0 w-full h-full object-cover scale-105"
                style={{ transform: `scale(1.05) translate(${mousePos.x * 5}px, ${mousePos.y * 5}px)` }}
             />
             <div className="absolute inset-0 bg-brand-red/10 mix-blend-overlay"></div>
          </div>

          {/* Architectural Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px] z-10 pointer-events-none"></div>
          
          {/* Vignette */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-brand-black/20 to-brand-black/90 z-10"></div>
      </div>

      {/* 2. Noise Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.12] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* 3. Header */}
      <header className={`relative z-20 flex justify-between items-start border-b border-white/10 pb-4 transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <div className="flex flex-col gap-2">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 bg-brand-red animate-pulse"></div>
             <span className="text-[10px] uppercase tracking-[0.25em] text-white font-bold">Portfolio 2025</span>
           </div>
           <h1 className="font-serif italic text-2xl tracking-wide group cursor-default">
             <span className="group-hover:text-brand-red transition-colors duration-300">James Smith</span>
           </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-12">
           <div className="text-right group cursor-default">
              <span className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1 group-hover:text-brand-red transition-colors">NYC Time</span>
              <span className="text-xs font-bold tracking-wider flex justify-end items-center gap-2 font-mono">
                {time} <Clock size={12} className="text-brand-red animate-spin-slow" />
              </span>
           </div>
           <div className="text-right group cursor-default">
              <span className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1 group-hover:text-brand-red transition-colors">Availability</span>
              <span className="text-xs font-bold text-brand-red tracking-wider flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
                  </span>
                  Open for Work
              </span>
           </div>
        </div>

        <button className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-red hover:text-white hover:border-brand-red transition-all duration-300 cursor-hover bg-white/5 backdrop-blur-sm group overflow-hidden relative">
           <span className="relative z-10"><Globe size={16} className="group-hover:animate-spin-slow" /></span>
        </button>
      </header>

      {/* 4. Center Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-center items-center w-full perspective-1000">
         
         {/* Background Giant Text - Static anchor */}
         <div 
             className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none"
         >
             <span className={`text-[35vw] font-black text-white/[0.02] blur-[2px] transition-transform duration-100 ease-out`}
                   style={{ 
                       transform: `translate(${mousePos.x * 10}px, ${mousePos.y * 10}px)` 
                   }}>
                JS
             </span>
         </div>

         {/* Main Typography Composition */}
         <div className="relative flex flex-col items-center">
             
             {/* Decorative Stripes */}
             <div 
                className="absolute -top-12 md:-top-16 -left-12 md:-left-24 opacity-80 transition-transform duration-200 ease-out will-change-transform mix-blend-difference"
                style={{
                    transform: `translate(${mousePos.x * 60}px, ${mousePos.y * 60}px) rotate(${mousePos.x * 10}deg)`
                }}
             >
                <div className="animate-spin-slow">
                    <Stripes className="w-32 h-32 text-brand-red" />
                </div>
             </div>

             {/* Volume (Serif) */}
             <div className={`flex items-baseline gap-4 md:gap-8 w-full transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <span className="hidden md:block text-xs font-mono text-brand-red tracking-widest -rotate-90 origin-bottom translate-y-4 font-bold">EST. 2024</span>
                <h2 className="text-6xl md:text-9xl font-serif italic tracking-tighter z-10 text-white mix-blend-overlay">Volume</h2>
             </div>
             
             {/* FOUR (Sans) - Main Title */}
             <div 
                className={`relative -mt-3 md:-mt-10 z-20 group ml-8 md:ml-32 transition-all duration-1000 delay-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
             >
                <h2 className="text-8xl md:text-[13rem] font-black uppercase leading-[0.85] tracking-tight transition-all duration-500 cursor-hover select-none flex text-white drop-shadow-2xl group-hover:tracking-widest">
                   {['F', 'O', 'U', 'R'].map((char, i) => (
                       <span 
                        key={i} 
                        className="inline-block hover:text-brand-red hover:-translate-y-4 transition-all duration-300 ease-out"
                        style={{ transitionDelay: `${i * 50}ms` }}
                       >
                           {char}
                       </span>
                   ))}
                </h2>
                
                {/* Sticker Element */}
                <div 
                    className="absolute -bottom-4 -right-4 md:-right-12 bg-white/90 backdrop-blur-md text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 shadow-2xl transition-transform duration-200 ease-out will-change-transform border border-white/50 rotate-3 group-hover:rotate-12 group-hover:scale-110"
                    style={{
                        transform: `rotate(${3 + (mousePos.x * 5)}deg) translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`
                    }}
                >
                   Editorial Edition
                </div>
             </div>
         </div>
      </div>

      {/* 5. Footer / Ticker */}
      <footer className={`relative z-20 border-t border-white/10 pt-4 overflow-hidden mask-linear-fade transition-all duration-1000 delay-[1200ms] ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex whitespace-nowrap animate-marquee w-max hover:[animation-play-state:paused]">
              {[...Array(12)].map((_, i) => (
                  <div key={i} className="flex items-center mx-8 opacity-50 hover:opacity-100 transition-opacity cursor-default group">
                      <Star size={8} className="text-brand-red mr-4 group-hover:rotate-180 transition-transform duration-500" />
                      <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300 group-hover:text-white transition-colors">Minimalist Portfolio</span>
                      <span className="mx-4 text-white/20">///</span>
                      <span className="text-xs font-serif italic text-gray-500">Edition 2025</span>
                  </div>
              ))}
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce hidden md:block">
             <MoveDown size={16} />
          </div>
      </footer>

    </section>
  );
};