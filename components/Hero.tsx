import React from 'react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-gray-900">
      <div className="absolute inset-0 bg-black opacity-30"></div>
      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 animate-fade-in-down tracking-tight">
          {PERSONAL_INFO.name}
        </h1>
        <p className="text-xl md:text-2xl text-teal-300 mb-8 animate-fade-in-up font-medium">
          {PERSONAL_INFO.title}
        </p>
        <a
          href="#projects"
          className="bg-teal-600 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-700 transition-all transform hover:scale-105 duration-300 ease-in-out hover:shadow-lg hover:shadow-teal-500/30"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;