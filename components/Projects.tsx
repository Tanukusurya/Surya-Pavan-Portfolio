import React from 'react';
import { PROJECTS } from '../constants';
import type { Project } from '../types';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl font-bold text-center mb-12 text-white relative inline-block">
      {children}
      <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2/3 h-1 bg-teal-500 rounded"></span>
    </h2>
);

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 group transform transition-all duration-300 hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-600/10 hover:-translate-y-2">
    <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">{project.title}</h3>
        <p className="text-xs font-mono bg-gray-700 text-gray-300 px-2 py-1 rounded">{project.date}</p>
      </div>
      <div className="mb-4">
        <p className="text-sm font-semibold text-teal-300">{project.technologies}</p>
      </div>
      <p className="text-gray-400 mb-4">{project.description}</p>
    </div>
  </div>
);


const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-gray-800/40">
      <div className="max-w-screen-lg mx-auto px-4 text-center">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;