import React, { useState } from 'react';
import { Stripes } from './Stripes';
import { ArrowRight } from 'lucide-react';

export const WelcomeSpread: React.FC = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  const contents = [
    { id: 1, title: "Introduction", page: "01" },
    { id: 2, title: "The Architect", page: "02" },
    { id: 3, title: "Capabilities", page: "03" },
    { id: 4, title: "Urban Study", page: "04" },
    { id: 5, title: "Editorial", page: "05" },
    { id: 6, title: "Identity", page: "06" },
  ];

  return (
    <section className="w-full min-h-screen bg-brand-white flex flex-col md:flex-row border-b border-gray-200 overflow-hidden">
      
      {/* Page 01: Manifesto */}
      <div className="w-full md:w-1/2 p-10 md:p-20 border-r border-gray-200 relative flex flex-col justify-between">
        <div>
            <div className="flex items-start gap-4 mb-8">
               <Stripes className="w-12 h-12 text-brand-red" rotation={-45} />
               <span className="text-6xl md:text-8xl font-black font-serif text-brand-black leading-none">01</span>
            </div>
            
            <h2 className="text-xl font-bold uppercase tracking-widest mb-8 text-brand-red">Manifesto</h2>

            <div className="text-xl md:text-2xl font-serif italic leading-relaxed text-brand-black/80 mb-12">
              "Design is not just what it looks like and feels like. Design is how it works, and how it makes you feel."
            </div>

            <div className="flex gap-8 text-xs text-gray-500 leading-relaxed max-w-md text-justify">
              <p>
                This portfolio represents a curated collection of works focusing on minimalism, structural integrity, and the interplay between light and shadow.
              </p>
              <p>
                Every project has a unique identity, forged from client requirements and creative freedom.
              </p>
            </div>
        </div>
        
        <div className="mt-10 md:mt-0">
             <div className="w-full h-px bg-gray-200 mb-4"></div>
             <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">Volume Four — 2025</p>
        </div>
      </div>

      {/* Page 02: Index */}
      <div className="w-full md:w-1/2 bg-[#FAFAFA] relative flex flex-col">
         <div className="absolute top-0 right-0 p-10 md:p-20 opacity-10 pointer-events-none">
            <span className="text-[20rem] font-black leading-none font-serif">02</span>
         </div>

         <div className="flex-1 flex flex-col justify-center p-10 md:p-24 relative z-10">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-red mb-12 block">Table of Contents</span>
            
            <ul className="space-y-0" onMouseLeave={() => setActiveItem(null)}>
               {contents.map((item) => (
                   <li 
                     key={item.id}
                     onMouseEnter={() => setActiveItem(item.id)}
                     className={`
                        flex items-center justify-between border-b border-gray-200 py-6 cursor-pointer group transition-all duration-300
                        ${activeItem !== null && activeItem !== item.id ? 'opacity-30 blur-[1px]' : 'opacity-100'}
                     `}
                   >
                        <div className="flex items-center gap-6">
                            <span className={`text-xs font-mono transition-colors duration-300 ${activeItem === item.id ? 'text-brand-red' : 'text-gray-400'}`}>
                                {item.page}
                            </span>
                            <span className={`text-2xl md:text-4xl font-serif italic transition-transform duration-300 ${activeItem === item.id ? 'translate-x-4 text-brand-black' : 'text-gray-600'}`}>
                                {item.title}
                            </span>
                        </div>
                        <ArrowRight 
                            size={18} 
                            className={`transform transition-all duration-300 ${activeItem === item.id ? 'opacity-100 -rotate-45 text-brand-red' : 'opacity-0 -translate-x-4'}`} 
                        />
                   </li>
               ))}
            </ul>
         </div>
      </div>

    </section>
  );
};