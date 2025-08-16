import React from 'react';
import { PERSONAL_INFO, SKILLS, EDUCATION_DATA, CERTIFICATIONS } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-3xl font-bold text-center mb-12 text-white relative inline-block">
      {children}
      <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2/3 h-1 bg-teal-500 rounded"></span>
    </h2>
);

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-screen-lg mx-auto px-4">
        <div className="text-center">
            <SectionTitle>About Me</SectionTitle>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
              {PERSONAL_INFO.objective}
            </p>
        </div>

        <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 text-white text-center">Technical Skills</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                {SKILLS.map((skill) => (
                    <div key={skill.category} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:shadow-teal-500/10 shadow-lg transition-shadow">
                        <h4 className="text-xl font-semibold text-teal-400 mb-4">{skill.category}</h4>
                        <div className="flex flex-wrap gap-2">
                            {skill.technologies.map(tech => (
                                <span key={tech} className="bg-gray-700 text-teal-300 text-sm font-medium px-3 py-1 rounded-full">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
        
        <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 text-white text-center">Education</h3>
            <div className="relative border-l-2 border-gray-700 pl-10">
                {EDUCATION_DATA.map((edu, index) => (
                    <div key={index} className="mb-10 relative">
                        {/* Timeline Dot */}
                        <div className="absolute w-4 h-4 bg-teal-500 rounded-full top-1 -left-[49px] border-4 border-gray-900"></div>
                        
                        {/* Content */}
                        <p className="text-gray-400 font-mono text-sm mb-1">{edu.period}</p>
                        <h3 className="text-xl font-bold text-teal-400">{edu.degree}</h3>
                        <p className="text-gray-300 font-medium">{edu.institution} - <span className="text-gray-400">{edu.location}</span></p>
                        <p className="text-gray-300 text-sm mt-1">CGPA: {edu.cgpa}</p>
                    </div>
                ))}
            </div>
        </div>

        <div className="text-center">
            <h3 className="text-2xl font-bold mb-8 text-white">Certifications</h3>
            <div className="flex flex-wrap justify-center gap-6">
                 {CERTIFICATIONS.map((cert, index) => (
                    <div key={index} className="bg-gray-800 py-3 px-6 rounded-full border border-gray-700 hover:border-teal-600 transition-colors">
                        <p className="font-medium text-gray-200">{cert.name} <span className="text-gray-400 text-sm">- {cert.issuer}</span></p>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default About;