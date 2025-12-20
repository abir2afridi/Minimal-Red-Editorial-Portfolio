import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { WelcomeSpread } from './components/WelcomeSpread';
import { ProfileSpread } from './components/ProfileSpread';
import { ProjectSpread } from './components/ProjectSpread';
import { Project, UserProfile } from './types';
import { CustomCursor } from './components/CustomCursor';
import { ScrollReveal } from './components/ScrollReveal';

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    number: '04',
    title: 'Brutalist Form',
    category: 'Architecture',
    description: 'A comprehensive study of red space and brutalist structures. This project aims to minimize clutter while maximizing visual impact through bold color choices and sharp geometry.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop', 
    year: '12 Nov 2024',
    location: 'Berlin, DE',
    budget: '45K',
    layout: 'standard'
  },
  {
    id: 'p2',
    number: '05',
    title: 'Crimson Edit',
    category: 'Editorial',
    description: 'High fashion meets traditional minimalist aesthetics. Using sharp silhouettes and deep red textures to create a juxtaposition of modern and classic design philosophies.',
    image: 'https://images.unsplash.com/photo-1539109132304-35191cc18399?q=80&w=1974&auto=format&fit=crop',
    year: '05 Jan 2025',
    location: 'Paris, FR',
    budget: '28K',
    layout: 'collage'
  },
  {
    id: 'p3',
    number: '06',
    title: 'Monolith ID',
    category: 'Branding',
    description: 'Corporate branding that refuses to be boring. Utilizing sharp angles and a monochromatic palette with aggressive red highlights to denote power and precision.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop',
    year: '18 Feb 2025',
    location: 'London, UK',
    budget: '85K',
    layout: 'grid'
  }
];

const USER_PROFILE: UserProfile = {
  name: 'James Smith',
  title: 'Visual Designer',
  bio: 'I am a multidisciplinary designer focusing on the intersection of typography and spatial design. My work challenges the boundaries of traditional layouts, often breaking the grid to find new forms of expression.',
  skills: ['Art Direction', 'Visual Identity', 'Photography', 'Editorial Design'],
  education: [
    { year: '2019', degree: 'MA Design Strategy', school: 'Royal College of Art' },
    { year: '2017', degree: 'BA Graphic Communication', school: 'UAL: Central Saint Martins' }
  ]
};

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Artificial delay to ensure smooth transition
    const timer = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!loaded) {
    return (
      <div className="w-full h-screen bg-brand-black flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-0.5 bg-brand-red animate-[grow_1.5s_ease-in-out_infinite]"></div>
        <span className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-black">Initialising_System</span>
      </div>
    );
  }

  return (
    <main className="w-full bg-brand-white min-h-screen font-sans selection:bg-brand-red selection:text-white cursor-none overflow-x-hidden">
      <CustomCursor />

      <Hero />
      
      <ScrollReveal threshold={0.1}>
        <WelcomeSpread />
      </ScrollReveal>

      <ScrollReveal threshold={0.1}>
        <ProfileSpread profile={USER_PROFILE} />
      </ScrollReveal>
      
      {INITIAL_PROJECTS.map((project) => (
        <ScrollReveal key={project.id} threshold={0.1}>
            <ProjectSpread project={project} />
        </ScrollReveal>
      ))}

      <footer className="bg-brand-black text-white py-32 px-10 text-center relative z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(208,0,0,0.2)_0%,transparent_70%)]"></div>
        </div>
        <ScrollReveal>
            <div className="w-24 h-1 bg-brand-red mx-auto mb-10"></div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 cursor-hover drop-shadow-2xl">Connect</h2>
            <div className="flex justify-center gap-8 mb-12">
                <a href="#" className="text-xs uppercase tracking-widest text-white/40 hover:text-brand-red transition-colors cursor-hover">Instagram</a>
                <a href="#" className="text-xs uppercase tracking-widest text-white/40 hover:text-brand-red transition-colors cursor-hover">Twitter</a>
                <a href="#" className="text-xs uppercase tracking-widest text-white/40 hover:text-brand-red transition-colors cursor-hover">LinkedIn</a>
            </div>
            <p className="text-[10px] uppercase tracking-[0.4em] opacity-30 font-bold">© 2025 James Smith • All Rights Reserved</p>
        </ScrollReveal>
      </footer>

      <style>{`
        @keyframes grow {
          0%, 100% { width: 0; opacity: 0; }
          50% { width: 100px; opacity: 1; }
        }
      `}</style>
    </main>
  );
}

export default App;
