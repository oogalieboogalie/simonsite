
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ManageAbout from './ManageAbout';
import ManageProjects from './ManageProjects';
import ManageBlog from './ManageBlog';
import { AboutData, BlogPost, Project } from '../types';

interface AdminDashboardProps {
  onLogout: () => void;
  aboutData: AboutData;
  setAboutData: React.Dispatch<React.SetStateAction<AboutData>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  blogPosts: BlogPost[];
  setBlogPosts: React.Dispatch<React.SetStateAction<BlogPost[]>>;
}

type Tab = 'about' | 'projects' | 'blog';

const AdminDashboard: React.FC<AdminDashboardProps> = (props) => {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <ManageAbout aboutData={props.aboutData} setAboutData={props.setAboutData} />;
      case 'projects':
        return <ManageProjects projects={props.projects} setProjects={props.setProjects} />;
      case 'blog':
        return <ManageBlog blogPosts={props.blogPosts} setBlogPosts={props.setBlogPosts} />;
      default:
        return null;
    }
  };
  
  const TabButton: React.FC<{tab: Tab, label: string}> = ({ tab, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Panel Administratora</h1>
          <div>
            <Link to="/" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mr-4">Zobacz Stronę</Link>
            <button onClick={props.onLogout} className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">Wyloguj</button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 pb-4">
            <TabButton tab="about" label="Zarządzaj 'O mnie'"/>
            <TabButton tab="projects" label="Zarządzaj Projektami"/>
            <TabButton tab="blog" label="Zarządzaj Wpisami"/>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
