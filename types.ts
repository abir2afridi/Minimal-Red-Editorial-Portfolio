export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
  location: string;
  budget: string;
  layout: 'standard' | 'collage' | 'grid';
}

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  skills: string[];
  education: {
    year: string;
    degree: string;
    school: string;
  }[];
}