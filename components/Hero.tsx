import React, { useEffect, useState, useRef } from 'react';
import { Stripes } from './Stripes';
import { Globe, Star, Clock, MoveDown, Instagram, Twitter, Dribbble, Camera, Maximize2, Scan, Hash } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clientPos, setClientPos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const [focusProgress, setFocusProgress] = useState(0);
  
  const globeRef = useRef<HTMLButtonElement>(null);
  const [globeOffset, setGlobeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsMounted(true);
    
    // Set initial spotlight position to center
    setClientPos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        setFocusProgress(100);
        clearInterval(interval);
      } else {
        setFocusProgress(progress);
      }
    }, 40);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2, 
        y: (e.clientY / window.innerHeight - 0.5) * 2 
      });
      
      setClientPos({ x: e.clientX, y: e.clientY });

      if (globeRef.current) {
        const rect = globeRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
        
        if (dist < 120) {
          setGlobeOffset({
            x: (e.clientX - centerX) * 0.45,
            y: (e.clientY - centerY) * 0.45
          });
        } else {
          setGlobeOffset({ x: 0, y: 0 });
        }
      }
    };

    const updateTime = () => {
        const now = new Date();
        setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    const timer = setInterval(updateTime, 1000);
    updateTime();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
      clearInterval(interval);
    };
  }, []);

  // New High-Contrast Minimalist Images
  const mainPhotoUrl = "https://images.unsplash.com/photo-1518005020480-170281bb2600?q=80&w=2073&auto=format&fit=crop"; 
  const secondaryPhotoUrl = "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=2070&auto=format&fit=crop";
  const thirdPhotoUrl = "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop";

  return (
    <section className="relative w-full h-screen bg-brand-black text-white overflow-hidden flex flex-row p-0 selection:bg-brand-red select-none">
      
      {/* 1. Background Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Base Image */}
          <img 
            src={mainPhotoUrl}
            alt="" 
            className="w-full h-full object-cover grayscale contrast-[1.4] brightness-[0.25]"
            style={{ 
              transform: `scale(1.1) translate(${mousePos.x * 5}px, ${mousePos.y * 5}px)`,
              filter: `blur(${Math.abs(mousePos.x) * 4}px)`
            }}
          />
          
          {/* Scanline & Grid Overlays */}
          <div className="absolute inset-0 z-10 opacity-[0.05] animate-scanline pointer-events-none overflow-hidden">
              <div className="w-full h-[1px] bg-brand-red shadow-[0_0_10px_#D00000]"></div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] z-10 opacity-30"></div>
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-brand-black/20 to-brand-black/95 z-10"></div>
      </div>

      {/* 2. Interactive "Lens" Reveal */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
            maskImage: `radial-gradient(circle 400px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 80%)`,
            WebkitMaskImage: `radial-gradient(circle 400px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 80%)`
        }}
      >
         <img 
            src={mainPhotoUrl}
            alt="" 
            className="w-full h-full object-cover brightness-110 contrast-110 saturate-[1.2]"
            style={{ transform: `scale(1.1) translate(${mousePos.x * 5}px, ${mousePos.y * 5}px)` }}
         />
      </div>

      {/* 3. Global Sidebar UI */}
      <aside className={`relative z-[70] w-16 md:w-20 border-r border-white/10 flex flex-col justify-between items-center py-10 bg-brand-black/40 backdrop-blur-md transition-transform duration-1000 delay-300 ${isMounted ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col items-center gap-10">
              <div className="flex flex-col items-center gap-2">
                  <Camera size={20} className="text-brand-red mb-1" />
                  <div className="w-[1px] h-20 bg-gradient-to-b from-brand-red to-transparent"></div>
              </div>
              <span className="text-[11px] font-black tracking-[0.8em] vertical-text -rotate-180 uppercase text-brand-red/60">ARCH_04</span>
          </div>
          
          <div className="flex flex-col gap-10 text-white/20">
              <Instagram size={18} className="hover:text-brand-red transition-all cursor-hover hover:scale-110 duration-300" />
              <Twitter size={18} className="hover:text-brand-red transition-all cursor-hover hover:scale-110 duration-300" />
              <Dribbble size={18} className="hover:text-brand-red transition-all cursor-hover hover:scale-110 duration-300" />
          </div>
          
          <div className="flex flex-col items-center gap-4">
              <span className="text-[10px] font-mono tracking-[0.5em] vertical-text -rotate-180 opacity-10 font-black">2025_ED</span>
              <div className="w-[1px] h-20 bg-white/5"></div>
          </div>
      </aside>

      {/* 4. Main Content Stack */}
      <div className="flex-1 flex flex-col relative">
          
          {/* Header */}
          <header className={`p-8 md:p-12 flex justify-between items-start z-[60] transition-all duration-1000 delay-500 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
            <div className="flex flex-col gap-2 group cursor-hover">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-brand-red animate-pulse"></div>
                 <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 font-black">Archive_Live</span>
               </div>
               <h1 className="font-serif italic text-3xl md:text-5xl tracking-tight leading-none text-white">James Smith</h1>
            </div>
            
            <div className="hidden xl:flex items-center gap-24">
               <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-[0.5em] text-white/10 mb-2 font-black">SYSTEM_SYNC</span>
                  <span className="text-sm font-black tracking-widest flex items-center gap-3 font-mono text-white/80">
                    {time} <Clock size={16} className="text-brand-red" />
                  </span>
               </div>
               <div className="text-right">
                  <span className="block text-[10px] uppercase tracking-[0.5em] text-white/10 mb-2 font-black">CORE_OPTIC</span>
                  <span className="text-sm font-black text-brand-red tracking-widest flex items-center gap-2">V4_EDITORIAL</span>
               </div>
            </div>

            <button 
              ref={globeRef}
              className="relative w-14 md:w-16 h-14 md:h-16 rounded-full border border-white/10 flex items-center justify-center hover:border-brand-red transition-all duration-500 cursor-hover group"
              style={{ transform: `translate(${globeOffset.x}px, ${globeOffset.y}px)` }}
            >
               <span className="relative z-10"><Globe size={24} className="group-hover:rotate-180 transition-transform duration-1000 group-hover:text-brand-red" /></span>
            </button>
          </header>

          {/* Asset Plates (Floating in 3D Space) */}
          <div className="absolute inset-0 z-20 pointer-events-none hidden lg:block overflow-hidden">
              <div 
                className="absolute w-[280px] h-[400px] top-[20%] left-[8%] shadow-2xl border-[12px] border-white overflow-hidden transition-all duration-700 ease-out"
                style={{ transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -20}px) rotate(${mousePos.x * -1}deg) scale(0.9)` }}
              >
                  <img src={secondaryPhotoUrl} className="w-full h-full object-cover grayscale contrast-125 opacity-40" />
              </div>
              <div 
                className="absolute w-[240px] h-[360px] bottom-[15%] right-[10%] shadow-2xl border-[12px] border-white overflow-hidden transition-all duration-1000 ease-out"
                style={{ transform: `translate(${mousePos.x * -60}px, ${mousePos.y * -50}px) rotate(${mousePos.x * 2}deg) scale(0.8)` }}
              >
                  <img src={thirdPhotoUrl} className="w-full h-full object-cover grayscale contrast-150 opacity-40" />
              </div>
          </div>

          {/* CENTER STAGE: THE TYPOGRAPHY (Vertical Centering Ensured) */}
          <div className="flex-1 relative flex flex-col justify-center items-center z-50 pointer-events-none">
             
             {/* Large Background Watermark */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.03]">
                 <span className="text-[60vw] font-black text-transparent select-none" style={{ WebkitTextStroke: '2px white' }}>JS</span>
             </div>

             <div 
              className={`relative flex flex-col items-center transition-all duration-1000 delay-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ 
                  perspective: '2000px',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${mousePos.x * 15}deg) rotateX(${mousePos.y * -15}deg)`
              }}
             >
                {/* Decorative Pattern Background */}
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] flex items-center justify-center -z-10 opacity-20">
                    <Stripes className="w-full h-32 text-brand-red/30" rotation={135} />
                </div>

                {/* Heading 1: VOLUME */}
                <div className="flex items-baseline gap-6 md:gap-16 translate-z-[100px] mb-[-2vh] md:mb-[-4vh]">
                    <span className="hidden lg:block text-[10px] xl:text-[12px] font-black text-brand-red tracking-[3em] -rotate-90 origin-bottom translate-y-16 uppercase font-mono">EDITION_V4</span>
                    <h2 className="text-[clamp(80px,18vw,280px)] font-serif italic tracking-tighter text-white drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] leading-[0.8] pointer-events-auto cursor-hover">
                      Volume
                    </h2>
                </div>
                
                {/* Heading 2: FOUR */}
                <div className="relative ml-8 md:ml-48 xl:ml-64 group translate-z-[250px] pointer-events-auto">
                    <h2 className="text-[clamp(120px,28vw,480px)] font-black uppercase leading-[0.75] tracking-tighter text-white transition-all duration-700 group-hover:tracking-widest drop-shadow-[0_40px_100px_rgba(0,0,0,0.9)] cursor-hover flex">
                       {['F', 'O', 'U', 'R'].map((char, i) => (
                           <span key={i} className="inline-block hover:text-brand-red transition-transform duration-500 hover:-translate-y-8" style={{ transitionDelay: `${i * 50}ms` }}>{char}</span>
                       ))}
                    </h2>
                    
                    {/* Floating Editorial Badge */}
                    <div className="absolute -bottom-8 md:-bottom-16 -right-12 md:-right-40 bg-white text-black p-4 md:p-8 shadow-[0_40px_80px_rgba(0,0,0,0.5)] border-l-[15px] md:border-l-[25px] border-brand-red hidden md:block translate-z-[300px]">
                        <div className="flex flex-col gap-1">
                            <span className="text-[14px] xl:text-[18px] font-black tracking-[0.2em] uppercase leading-none">ARC_004_SPEC</span>
                            <span className="text-[9px] xl:text-[11px] font-mono opacity-40 uppercase tracking-[0.1em] font-black flex items-center gap-2 mt-2">
                              <Maximize2 size={12} className="text-brand-red" /> 16K_RAW_RENDER
                            </span>
                        </div>
                    </div>
                </div>
             </div>
          </div>

          {/* Footer Marquee & Scroll Indicator */}
          <footer className={`mt-auto p-8 md:p-12 z-[60] transition-all duration-1000 delay-[1200ms] ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
              <div className="border-t border-white/10 pt-8 overflow-hidden mask-linear-fade">
                  <div className="flex whitespace-nowrap animate-marquee w-max">
                      {[...Array(6)].map((_, i) => (
                          <div key={i} className="flex items-center mx-20 md:mx-32 opacity-25 hover:opacity-100 transition-opacity duration-500 cursor-default">
                              <Star size={16} className="text-brand-red mr-10" />
                              <span className="text-[14px] md:text-[18px] font-black uppercase tracking-[0.8em] text-white">Curated_Masterworks_Selection</span>
                              <span className="mx-12 text-white/20 font-mono">///</span>
                              <span className="text-[14px] md:text-[18px] font-mono text-gray-400 italic">2025_GLOBAL_RELEASE</span>
                          </div>
                      ))}
                  </div>
              </div>
              
              {/* Center Bounce Arrow */}
              <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 text-white/10 animate-bounce pointer-events-none hidden lg:block">
                 <MoveDown size={32} />
              </div>
          </footer>

          {/* 5. Lens Reticle (Independent Tracking HUD) */}
          <div 
            className="absolute pointer-events-none z-[100] transition-all duration-150 ease-out hidden lg:block"
            style={{ left: clientPos.x, top: clientPos.y, transform: 'translate(-50%, -50%)' }}
          >
            <div className="relative">
               <div className="absolute -top-[30px] left-1/2 -translate-x-1/2 w-[1px] h-16 bg-brand-red/30"></div>
               <div className="absolute top-1/2 -translate-y-1/2 -left-[30px] w-16 h-[1px] bg-brand-red/30"></div>
               <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full border border-brand-red animate-ping opacity-20"></div>
               <div className="absolute top-6 left-6 text-[8px] font-mono text-brand-red tracking-[0.4em] uppercase font-black whitespace-nowrap bg-black/60 px-2 py-1 border border-brand-red/20 shadow-xl">
                 LOCKED: SENSOR_V4
               </div>
            </div>
          </div>
      </div>

      <style>{`
        .vertical-text { writing-mode: vertical-rl; }
        .mask-linear-fade {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        .animate-scanline {
          animation: scanline 8s linear infinite;
        }
        .translate-z-[100px] { transform: translateZ(100px); }
        .translate-z-[250px] { transform: translateZ(250px); }
        .translate-z-[300px] { transform: translateZ(300px); }
      `}</style>
    </section>
  );
};