
export interface Skill {
  category: string;
  technologies: string[];
}

export interface Project {
  title: string;
  technologies: string;
  description: string;
  imageUrl: string;
  date: string;
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
    cgpa: string;
}

export interface Certificate {
    name: string;
    issuer: string;
}
