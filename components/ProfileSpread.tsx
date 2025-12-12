import React from 'react';
import { UserProfile } from '../types';
import { Stripes } from './Stripes';

interface ProfileProps {
    profile: UserProfile;
}

export const ProfileSpread: React.FC<ProfileProps> = ({ profile }) => {
  return (
    <section className="w-full min-h-screen bg-brand-white grid grid-cols-1 md:grid-cols-12 border-b border-gray-200">
      
      {/* Left Column: Image & Number (5 cols) */}
      <div className="md:col-span-5 relative h-[50vh] md:h-auto border-r border-gray-200 overflow-hidden group">
         <div className="absolute inset-0 bg-brand-black/5 z-0"></div>
         <img 
            src="https://picsum.photos/seed/man1/800/1200" 
            alt="Profile" 
            className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
         />
         <div className="absolute top-10 left-10 z-10 mix-blend-difference text-white">
             <span className="block text-xs font-bold uppercase tracking-[0.3em] mb-2">Biography</span>
             <h2 className="text-5xl font-serif italic">The<br/>Creator</h2>
         </div>
         <div className="absolute bottom-10 right-10 z-10">
             <Stripes className="w-24 h-24 text-brand-red" />
         </div>
      </div>

      {/* Right Column: Content (7 cols) */}
      <div className="md:col-span-7 p-10 md:p-20 flex flex-col justify-center bg-white relative">
         <div className="absolute top-10 right-10 text-9xl font-black text-gray-50 -z-0 select-none">03</div>

         <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-black uppercase mb-2 tracking-tight">{profile.name}</h1>
            <p className="text-sm font-mono text-brand-red mb-8 uppercase tracking-widest">/// {profile.title}</p>
            
            <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-xl mb-12 border-l-2 border-brand-red pl-6">
                {profile.bio}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Education */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-black rounded-full"></span> Education
                    </h3>
                    <div className="space-y-6 border-l border-gray-200 pl-6 ml-1">
                        {profile.education.map((edu, idx) => (
                            <div key={idx} className="relative">
                                <span className="absolute -left-[29px] top-1 w-3 h-3 border-2 border-brand-white bg-brand-red rounded-full"></span>
                                <span className="text-xs font-mono text-gray-400 block mb-1">{edu.year}</span>
                                <h4 className="font-bold text-sm">{edu.degree}</h4>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">{edu.school}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Skills */}
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <span className="w-2 h-2 bg-black rounded-full"></span> Expertise
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {profile.skills.map((skill, idx) => (
                            <span 
                                key={idx} 
                                className="px-4 py-2 border border-gray-200 text-xs font-bold uppercase tracking-wider hover:bg-brand-black hover:text-white hover:border-brand-black transition-colors cursor-default"
                            >
                                {skill}
                            </span>
                        ))}
                        <span className="px-4 py-2 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-400 border-dashed">
                            + More
                        </span>
                    </div>
                </div>
            </div>

            {/* Signature Area */}
            <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-end">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase font-bold text-gray-400">Contact</span>
                    <a href="mailto:hello@jamessmith.com" className="text-lg font-serif italic hover:text-brand-red transition-colors">hello@jamessmith.com</a>
                </div>
                <div className="font-serif italic text-2xl opacity-50 -rotate-2">James S.</div>
            </div>
         </div>
      </div>
    </section>
  );
};