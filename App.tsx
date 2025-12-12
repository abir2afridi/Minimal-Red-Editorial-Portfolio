import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { WelcomeSpread } from './components/WelcomeSpread';
import { ProfileSpread } from './components/ProfileSpread';
import { ProjectSpread } from './components/ProjectSpread';
import { Project, UserProfile } from './types';
import { CustomCursor } from './components/CustomCursor';
import { ChatWidget } from './components/ChatWidget';
import { ScrollReveal } from './components/ScrollReveal';

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    number: '04',
    title: 'Project Minimal',
    category: 'Architecture',
    description: 'A comprehensive study of red space and brutalist structures. This project aims to minimize clutter while maximizing visual impact through bold color choices.',
    image: 'https://picsum.photos/seed/redhair/600/800', // Red hair woman
    year: '24 July 2040',
    location: 'Address Here',
    budget: '30K',
    layout: 'standard'
  },
  {
    id: 'p2',
    number: '05',
    title: 'Fashion Edit',
    category: 'Editorial',
    description: 'High fashion meets traditional Asian aesthetics. Using fans and silk textures to create a juxtaposition of old and new world design philosophies.',
    image: 'https://picsum.photos/seed/asianfashion/600/800', // Fan/Fashion
    year: '24 July 2040',
    location: 'Kyoto, JP',
    budget: '45K',
    layout: 'collage'
  },
  {
    id: 'p3',
    number: '06',
    title: 'Corporate Identity',
    category: 'Branding',
    description: 'Corporate branding that refuses to be boring. Utilizing sharp angles and a monochromatic palette with aggressive red highlights to denote power.',
    image: 'https://picsum.photos/seed/suitwoman/600/800', // Red suit
    year: '24 July 2040',
    location: 'London, UK',
    budget: '120K',
    layout: 'grid'
  }
];

const USER_PROFILE: UserProfile = {
  name: 'James Smith',
  title: 'Graphic Designer',
  bio: 'I am a multidisciplinary designer focusing on the intersection of typography and spatial design. My work challenges the boundaries of traditional layouts, often breaking the grid to find new forms of expression.',
  skills: ['Illustration', 'Digital Art', 'Photography', 'UI Design'],
  education: [
    { year: '2016', degree: 'BSc in Graphics', school: 'Institute Name Here' },
    { year: '2018', degree: 'MSc in Graphics', school: 'University Name Here' }
  ]
};

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 500);
  }, []);

  // Construct context for the AI Chat
  const chatContext = `
    Profile: ${JSON.stringify(USER_PROFILE)}
    Projects: ${JSON.stringify(INITIAL_PROJECTS)}
  `;

  if (!loaded) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="w-full bg-brand-white min-h-screen font-sans selection:bg-brand-red selection:text-white cursor-none">
      <CustomCursor />
      <ChatWidget contextData={chatContext} />

      <Hero />
      
      <ScrollReveal threshold={0.2}>
        <WelcomeSpread />
      </ScrollReveal>

      <ScrollReveal threshold={0.2}>
        <ProfileSpread profile={USER_PROFILE} />
      </ScrollReveal>
      
      {INITIAL_PROJECTS.map((project, index) => (
        <ScrollReveal key={project.id} threshold={0.15}>
            <ProjectSpread project={project} />
        </ScrollReveal>
      ))}

      {/* Footer / End */}
      <footer className="bg-brand-black text-white py-20 px-10 text-center relative z-10">
        <ScrollReveal>
            <div className="w-20 h-0.5 bg-brand-red mx-auto mb-6"></div>
            <h2 className="text-4xl font-bold uppercase tracking-widest mb-4 cursor-hover">Thanks for Watching</h2>
            <div className="w-20 h-1 bg-brand-red mx-auto mb-8"></div>
            <p className="text-xs uppercase tracking-[0.3em] opacity-50">© 2024 James Smith Portfolio</p>
        </ScrollReveal>
      </footer>
    </main>
  );
}

export default App;