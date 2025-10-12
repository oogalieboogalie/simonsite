import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-black/50 border border-gray-700">
      <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="bg-red-900/50 text-red-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex space-x-4 mt-6">
          <a href={project.liveSiteUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-red-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-700 transition-colors duration-300">
            Zobacz szczegóły
          </a>
          <a href={project.sourceCodeUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-gray-700 text-gray-200 font-semibold py-2 px-4 rounded-md hover:bg-gray-600 transition-colors duration-300">
            Przeczytaj fragment
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
