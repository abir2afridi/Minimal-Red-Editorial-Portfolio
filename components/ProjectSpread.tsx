import React, { useState } from 'react';
import { Project } from '../types';
import { Stripes } from './Stripes';
import { Sparkles } from 'lucide-react';
import { rewriteContent } from '../services/geminiService';
import { ScrollReveal } from './ScrollReveal';

interface ProjectSpreadProps {
  project: Project;
}

export const ProjectSpread: React.FC<ProjectSpreadProps> = ({ project }) => {
  const [description, setDescription] = useState(project.description);
  const [isEnhancing, setIsEnhancing] = useState(false);

  const handleEnhance = async () => {
    setIsEnhancing(true);
    const newText = await rewriteContent(description, `Project titled ${project.title} (${project.category})`);
    setDescription(newText);
    setIsEnhancing(false);
  };

  const renderContent = () => (
    <div className="flex flex-col h-full justify-center relative">
        <ScrollReveal delay={100} direction="up">
            <h1 className="text-6xl md:text-8xl font-black text-brand-black mb-2 leading-[0.8] cursor-hover">
                {project.number}
            </h1>
        </ScrollReveal>
        <ScrollReveal delay={200} direction="up">
            <h2 className="text-xl font-bold uppercase tracking-[0.2em] mb-8">
                {project.title.split(' ').map((word, i) => (
                    <span key={i} className={i === 1 ? 'text-brand-red' : ''}>{word} <br/></span>
                ))}
            </h2>
        </ScrollReveal>

        <div className="mb-8">
            <ScrollReveal delay={300} direction="up">
                <h3 className="text-xs font-bold uppercase border-b border-gray-300 pb-1 mb-2 w-16">Description</h3>
                <p className="text-xs text-gray-600 leading-relaxed text-justify mb-4 min-h-[80px]">
                    {description}
                </p>
                <button 
                    onClick={handleEnhance}
                    disabled={isEnhancing}
                    className="group relative px-6 py-3 bg-gray-50 overflow-hidden border border-gray-200 text-[10px] uppercase font-bold tracking-widest text-brand-black hover:text-white transition-colors disabled:opacity-50 cursor-hover"
                >
                    <span className="absolute inset-0 w-full h-full bg-brand-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
                    <span className="relative flex items-center gap-2">
                        <Sparkles size={12} className={isEnhancing ? "animate-spin" : ""} /> 
                        {isEnhancing ? 'Refining...' : 'Enhance Text'}
                    </span>
                </button>
            </ScrollReveal>
        </div>

        <ScrollReveal delay={400} direction="up">
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-[10px] uppercase tracking-wider text-gray-500 border-l-2 border-brand-red pl-4">
                <div>
                    <span className="block font-bold text-black">Budget</span>
                    {project.budget}
                </div>
                <div>
                    <span className="block font-bold text-black">Status</span>
                    Done
                </div>
                <div>
                    <span className="block font-bold text-black">Location</span>
                    {project.location}
                </div>
                <div>
                    <span className="block font-bold text-black">Date</span>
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
        
        {/* Standard Layout */}
        {isLayoutStandard && (
            <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-5/12 p-10 md:p-20 order-2 md:order-1">
                    {renderContent()}
                </div>
                <div className="w-full md:w-7/12 relative order-1 md:order-2 min-h-[50vh] md:min-h-screen group">
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-gray-100 z-0"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-3/4 z-10 shadow-2xl overflow-hidden cursor-hover">
                         <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="absolute top-0 left-10 w-4 h-full bg-stripes-red hidden md:block">
                        <Stripes className="w-full h-full text-brand-red/20" />
                    </div>
                     <div className="absolute bottom-20 -left-6 bg-brand-red text-white p-4 z-20 hidden md:block">
                        <Stripes className="w-8 h-8 text-white" />
                    </div>
                </div>
            </div>
        )}

        {/* Collage Layout */}
        {isLayoutCollage && (
            <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-5/12 p-10 md:p-20">
                     <ScrollReveal delay={100}>
                        <div className="flex items-center gap-4 mb-12">
                            <h1 className="text-6xl font-black text-brand-red">05</h1>
                            <Stripes className="w-12 h-12 text-black" rotation={-45} />
                        </div>
                     </ScrollReveal>
                     {renderContent()}
                </div>
                <div className="w-full md:w-7/12 bg-[#F0F0F0] relative p-10 flex items-center justify-center min-h-[50vh]">
                    <div className="absolute top-10 left-10 w-32 h-32 bg-brand-red"></div>
                    <div className="absolute bottom-20 right-20 w-40 h-64 bg-brand-black"></div>
                    
                    <div className="relative z-10 w-3/4 h-3/4 shadow-xl border-4 border-white overflow-hidden cursor-hover">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                    </div>
                    
                    <div className="absolute bottom-10 left-20 w-40 h-40 z-20 border-8 border-white shadow-lg hidden md:block overflow-hidden">
                        <img src={`https://picsum.photos/seed/${project.id}-alt/200/200`} alt="Detail" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                    </div>
                </div>
            </div>
        )}

        {/* Grid Layout */}
        {isLayoutGrid && (
             <div className="flex flex-col md:flex-row h-full">
                <div className="w-full md:w-1/2 p-10 md:p-20 flex flex-col justify-center order-2 md:order-1">
                   <div className="mb-8">
                       <Stripes className="w-full h-32 text-brand-red mb-8" />
                       {renderContent()}
                   </div>
                   <div className="bg-brand-red w-full h-40 mt-8 relative overflow-hidden group cursor-hover">
                       <img src={`https://picsum.photos/seed/${project.id}-extra/400/200`} className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50 transition-transform duration-700 group-hover:scale-110" />
                       <div className="absolute bottom-2 left-4 text-white font-bold text-xs">Fig 2.1</div>
                   </div>
                </div>
                
                <div className="w-full md:w-1/2 bg-white p-4 md:p-10 grid grid-rows-2 gap-4 order-1 md:order-2 h-screen">
                    <div className="bg-brand-red w-full h-full relative overflow-hidden group cursor-hover">
                         <img src={project.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-100 relative group overflow-hidden cursor-hover">
                             <img src={`https://picsum.photos/seed/${project.id}-grid1/300/300`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                        </div>
                        <div className="bg-white p-6 flex flex-col justify-between border border-gray-200">
                            <h4 className="text-xl font-bold uppercase leading-none">Project<br/>Minimal</h4>
                            <div className="text-[10px] text-gray-400 space-y-2 mt-4">
                                <p>Budget: {project.budget}</p>
                                <p>Status: Done</p>
                                <p>Date: {project.year}</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        )}

    </section>
  );
};