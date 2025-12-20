import React, { useEffect, useState, useRef } from 'react';
import { Stripes } from './Stripes';
import { Globe, Clock, MoveDown, Instagram, Twitter, Dribbble, Camera, Maximize2, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [clientPos, setClientPos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  
  const globeRef = useRef<HTMLButtonElement>(null);
  const [globeOffset, setGlobeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsMounted(true);
    setClientPos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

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
        
        if (dist < 150) {
          setGlobeOffset({
            x: (e.clientX - centerX) * 0.4,
            y: (e.clientY - centerY) * 0.4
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
    };
  }, []);

  // Updated High-End Editorial Images
  const mainPhotoUrl = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2040&auto=format&fit=crop"; 
  const secondaryPhotoUrl = "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop";
  const thirdPhotoUrl = "https://images.unsplash.com/photo-1550614000-4895a10e1bfd?q=80&w=1974&auto=format&fit=crop";

  return (
    <section className="relative w-full h-screen bg-brand-black text-white overflow-hidden flex flex-row p-0 selection:bg-brand-red select-none">
      
      {/* 1. Background Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
          <img 
            src={mainPhotoUrl}
            alt="" 
            className="w-full h-full object-cover grayscale contrast-[1.5] brightness-[0.2]"
            style={{ 
              transform: `scale(1.1) translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
              filter: `blur(${Math.abs(mousePos.x) * 3}px)`
            }}
          />
          
          <div className="absolute inset-0 z-10 opacity-[0.05] animate-scanline pointer-events-none overflow-hidden">
              <div className="w-full h-[1px] bg-brand-red shadow-[0_0_10px_#D00000]"></div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] z-10 opacity-30"></div>
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-brand-black/40 to-brand-black/95 z-10"></div>
      </div>

      {/* 2. Interactive "Lens" Reveal */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
            maskImage: `radial-gradient(circle 350px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 80%)`,
            WebkitMaskImage: `radial-gradient(circle 350px at ${clientPos.x}px ${clientPos.y}px, black 0%, transparent 80%)`
        }}
      >
         <img 
            src={mainPhotoUrl}
            alt="" 
            className="w-full h-full object-cover brightness-125 contrast-125 saturate-0"
            style={{ transform: `scale(1.1) translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)` }}
         />
      </div>

      {/* 3. Global Sidebar UI */}
      <aside className={`relative z-[70] w-16 md:w-20 border-r border-white/10 flex flex-col justify-between items-center py-10 bg-brand-black/60 backdrop-blur-xl transition-transform duration-1000 delay-300 ${isMounted ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex flex-col items-center gap-10">
              <div className="flex flex-col items-center gap-2">
                  <Camera size={20} className="text-brand-red mb-1" />
                  <div className="w-[1px] h-20 bg-gradient-to-b from-brand-red to-transparent"></div>
              </div>
              <span className="text-[10px] font-black tracking-[0.8em] vertical-text -rotate-180 uppercase text-brand-red/60">COL_V.04</span>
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
                  <span className="text-sm font-black text-brand-red tracking-widest flex items-center gap-2 uppercase">Editorial_V4</span>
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

          {/* Asset Plates */}
          <div className="absolute inset-0 z-20 pointer-events-none hidden lg:block overflow-hidden">
              <div 
                className="absolute w-[300px] h-[450px] top-[15%] left-[5%] shadow-2xl border-[15px] border-white/5 backdrop-blur-sm overflow-hidden transition-all duration-700 ease-out"
                style={{ transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -15}px) rotate(${mousePos.x * -2}deg) scale(0.9)` }}
              >
                  <img src={secondaryPhotoUrl} className="w-full h-full object-cover grayscale contrast-125 opacity-30" />
              </div>
              <div 
                className="absolute w-[260px] h-[380px] bottom-[10%] right-[8%] shadow-2xl border-[15px] border-white/5 backdrop-blur-sm overflow-hidden transition-all duration-1000 ease-out"
                style={{ transform: `translate(${mousePos.x * -40}px, ${mousePos.y * -30}px) rotate(${mousePos.x * 3}deg) scale(0.85)` }}
              >
                  <img src={thirdPhotoUrl} className="w-full h-full object-cover grayscale contrast-150 opacity-30" />
              </div>
          </div>

          {/* Typography Center */}
          <div className="flex-1 relative flex flex-col justify-center items-center z-50 pointer-events-none">
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-[0.02]">
                 <span className="text-[70vw] font-black text-white select-none">JS</span>
             </div>

             <div 
              className={`relative flex flex-col items-center transition-all duration-1000 delay-700 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
              style={{ 
                  perspective: '1500px',
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${mousePos.x * 12}deg) rotateX(${mousePos.y * -12}deg)`
              }}
             >
                <div className="flex items-baseline gap-6 md:gap-16 mb-[-1vh] md:mb-[-3vh]">
                    <span className="hidden lg:block text-[10px] xl:text-[12px] font-black text-brand-red tracking-[3em] -rotate-90 origin-bottom translate-y-20 uppercase font-mono">EDITION_V4</span>
                    <h2 className="text-[clamp(80px,16vw,260px)] font-serif italic tracking-tighter text-white drop-shadow-[0_20px_50px_rgba(0,0,0,1)] leading-[0.8]">
                      Volume
                    </h2>
                </div>
                
                <div className="relative ml-8 md:ml-48 xl:ml-72 group">
                    <h2 className="text-[clamp(120px,26vw,440px)] font-black uppercase leading-[0.75] tracking-tighter text-white transition-all duration-700 group-hover:tracking-widest drop-shadow-[0_40px_100px_rgba(0,0,0,1)] flex">
                       {['F', 'O', 'U', 'R'].map((char, i) => (
                           <span key={i} className="inline-block hover:text-brand-red transition-transform duration-500 hover:-translate-y-6">{char}</span>
                       ))}
                    </h2>
                    
                    <div className="absolute -bottom-10 md:-bottom-20 -right-16 md:-right-48 bg-white text-black p-5 md:p-10 shadow-[0_50px_100px_rgba(0,0,0,0.6)] border-l-[20px] md:border-l-[30px] border-brand-red hidden md:block">
                        <div className="flex flex-col gap-1">
                            <span className="text-[14px] xl:text-[20px] font-black tracking-[0.2em] uppercase leading-none">ARC_004_FULL</span>
                            <span className="text-[10px] xl:text-[12px] font-mono opacity-50 uppercase tracking-[0.1em] font-black flex items-center gap-2 mt-3">
                              <Maximize2 size={12} className="text-brand-red" /> 32K_SCAN_RESOLVE
                            </span>
                        </div>
                    </div>
                </div>
             </div>
          </div>

          {/* Footer Marquee */}
          <footer className={`mt-auto p-8 md:p-12 z-[60] transition-all duration-1000 delay-[1200ms] ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
              <div className="border-t border-white/10 pt-8 overflow-hidden mask-linear-fade">
                  <div className="flex whitespace-nowrap animate-marquee w-max">
                      {[...Array(6)].map((_, i) => (
                          <div key={i} className="flex items-center mx-20 md:mx-32 opacity-20 hover:opacity-100 transition-opacity duration-500 cursor-default">
                              <Star size={14} className="text-brand-red mr-8" />
                              <span className="text-[14px] md:text-[16px] font-black uppercase tracking-[0.8em] text-white">Elite_Visual_Identity_Curated</span>
                              <span className="mx-12 text-white/10 font-mono">///</span>
                              <span className="text-[14px] md:text-[16px] font-mono text-gray-500 italic">2025_STUDIO_ARCHIVE</span>
                          </div>
                      ))}
                  </div>
              </div>
              
              <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 text-white/20 animate-bounce pointer-events-none hidden lg:block">
                 <MoveDown size={28} />
              </div>
          </footer>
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
          animation: scanline 10s linear infinite;
        }
      `}</style>
    </section>
  );
};
