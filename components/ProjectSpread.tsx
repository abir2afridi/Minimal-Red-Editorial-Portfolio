import React from 'react';
import { Project } from '../types';
import { Stripes } from './Stripes';
import { ScrollReveal } from './ScrollReveal';

interface ProjectSpreadProps {
  project: Project;
}

export const ProjectSpread: React.FC<ProjectSpreadProps> = ({ project }) => {
  const renderContent = () => (
    <div className="flex flex-col h-full justify-center relative">
        <ScrollReveal delay={100} direction="up">
            <h1 className="text-6xl md:text-9xl font-black text-brand-black mb-4 leading-[0.8] cursor-hover tracking-tighter">
                {project.number}
            </h1>
        </ScrollReveal>
        <ScrollReveal delay={200} direction="up">
            <h2 className="text-2xl font-bold uppercase tracking-[0.3em] mb-10 leading-tight">
                {project.title.split(' ').map((word, i) => (
                    <span key={i} className={i === 1 ? 'text-brand-red' : ''}>{word} <br/></span>
                ))}
            </h2>
        </ScrollReveal>

        <div className="mb-10">
            <ScrollReveal delay={300} direction="up">
                <h3 className="text-[10px] font-black uppercase border-b border-gray-300 pb-2 mb-4 w-20 tracking-widest text-gray-400">Context</h3>
                <p className="text-sm text-gray-600 leading-relaxed text-justify mb-4 max-w-sm">
                    {project.description}
                </p>
            </ScrollReveal>
        </div>

        <ScrollReveal delay={400} direction="up">
            <div className="grid grid-cols-2 gap-y-6 gap-x-12 text-[10px] uppercase tracking-widest text-gray-400 border-l-[3px] border-brand-red pl-6">
                <div>
                    <span className="block font-black text-black mb-1">Valuation</span>
                    {project.budget}
                </div>
                <div>
                    <span className="block font-black text-black mb-1">State</span>
                    Complete
                </div>
                <div>
                    <span className="block font-black text-black mb-1">Region</span>
                    {project.location}
                </div>
                <div>
                    <span className="block font-black text-black mb-1">Released</span>
                    {project.year}
                </div>
            </div>
        </ScrollReveal>
    </div>
  );

  const isLayoutStandard = project.layout === 'standard';
  const isLayoutCollage = project.layout === 'collage';
  const isLayoutGrid = project.layout === 'grid';

  return (
    <section className="w-full min-h-screen bg-brand-white border-b border-gray-200 overflow-hidden">
        
        {isLayoutStandard && (
            <div className="flex flex-col md:flex-row h-full min-h-screen">
                <div className="w-full md:w-5/12 p-10 md:p-24 order-2 md:order-1 flex flex-col justify-center">
                    {renderContent()}
                </div>
                <div className="w-full md:w-7/12 relative order-1 md:order-2 min-h-[60vh] md:min-h-screen group">
                    <div className="absolute top-0 right-0 w-3/4 h-full bg-gray-100/50 z-0"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 z-10 shadow-2xl overflow-hidden cursor-hover border-[20px] border-white">
                         <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    </div>
                    <div className="absolute top-0 left-20 w-8 h-full hidden md:block opacity-10">
                        <Stripes className="w-full h-full text-brand-red" />
                    </div>
                </div>
            </div>
        )}

        {isLayoutCollage && (
            <div className="flex flex-col md:flex-row h-full min-h-screen">
                <div className="w-full md:w-5/12 p-10 md:p-24 flex flex-col justify-center">
                     <ScrollReveal delay={100}>
                        <div className="flex items-center gap-6 mb-16">
                            <h1 className="text-7xl font-black text-brand-red leading-none tracking-tighter">05</h1>
                            <div className="w-16 h-0.5 bg-black"></div>
                        </div>
                     </ScrollReveal>
                     {renderContent()}
                </div>
                <div className="w-full md:w-7/12 bg-zinc-100 relative p-10 flex items-center justify-center min-h-[60vh]">
                    <div className="absolute top-20 left-20 w-48 h-48 bg-brand-red/10 animate-pulse"></div>
                    <div className="absolute bottom-32 right-32 w-64 h-80 bg-brand-black shadow-2xl"></div>
                    
                    <div className="relative z-10 w-4/5 h-3/4 shadow-2xl border-[15px] border-white overflow-hidden cursor-hover">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110" />
                    </div>
                </div>
            </div>
        )}

        {isLayoutGrid && (
             <div className="flex flex-col md:flex-row h-full min-h-screen">
                <div className="w-full md:w-1/2 p-10 md:p-24 flex flex-col justify-center order-2 md:order-1">
                   <div className="mb-12">
                       <Stripes className="w-full h-40 text-brand-red/5 mb-12" />
                       {renderContent()}
                   </div>
                </div>
                
                <div className="w-full md:w-1/2 bg-white p-6 md:p-16 grid grid-rows-2 gap-8 order-1 md:order-2 min-h-screen">
                    <div className="bg-brand-red w-full h-full relative overflow-hidden group cursor-hover shadow-xl">
                         <img src={project.image} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" />
                         <div className="absolute inset-0 bg-brand-red/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                     <div className="grid grid-cols-2 gap-8">
                        <div className="bg-gray-100 relative group overflow-hidden cursor-hover shadow-lg">
                             <img src={`https://picsum.photos/seed/${project.id}-grid/800/800`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
                        </div>
                        <div className="bg-brand-black p-8 flex flex-col justify-between shadow-lg text-white">
                            <h4 className="text-2xl font-black uppercase leading-none tracking-tight">System<br/>Archive</h4>
                            <div className="text-[9px] text-white/30 space-y-3 mt-6 font-mono tracking-widest uppercase">
                                <p>Reference: {project.id}-ARC</p>
                                <p>Format: Digital_Edit</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        )}
    </section>
  );
};
