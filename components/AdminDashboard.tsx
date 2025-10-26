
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

const AboutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>;
const ProjectsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.042 1.9l-2.024.962a1 1 0 000 1.84l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.84l-2.024-.962a.999.999 0 01-.042-1.9l2.652-1.262a1 1 0 000-1.84l-7-3zM10 14.56l-5-2.143 1.675-.798a1 1 0 00.65-1.78L5.33 8.351l5-2.143 2.024.962a1 1 0 00.65 1.78L14.67 10.5l-5 2.143z" /></svg>;
const BlogIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>;

const AdminDashboard: React.FC<AdminDashboardProps> = (props) => {
  const [activeTab, setActiveTab] = useState<Tab>('about');

  const handleExport = () => {
    const allData = {
      aboutData: props.aboutData,
      projects: props.projects,
      blogPosts: props.blogPosts,
    };
    const jsonString = JSON.stringify(allData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `simon-website-backup-${new Date().toISOString()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') {
          alert('Błąd: Nie można odczytać pliku.');
          return;
        }

        const importedData = JSON.parse(text);

        if (confirm('Czy na pewno chcesz nadpisać obecne dane? Ta operacja jest nieodwracalna.')) {
          if (importedData.aboutData) props.setAboutData(importedData.aboutData);
          if (importedData.projects) props.setProjects(importedData.projects);
          if (importedData.blogPosts) props.setBlogPosts(importedData.blogPosts);
          alert('Dane zostały pomyślnie zaimportowane!');
        }
      } catch (error) {
        alert('Błąd podczas importowania danych. Upewnij się, że plik jest poprawnym plikiem JSON z backupem.');
        console.error("Import error:", error);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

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
  
  const TabButton: React.FC<{tab: Tab, label: string, icon: React.ReactNode}> = ({ tab, label, icon }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === tab ? 'bg-indigo-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Panel Administratora</h1>
          <div className="flex items-center space-x-4">
            <button onClick={handleExport} className="text-sm bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600">Eksportuj Dane</button>
            <button onClick={() => document.getElementById('import-input')?.click()} className="text-sm bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600">Importuj Dane</button>
            <input type="file" id="import-input" accept=".json" onChange={handleImport} className="hidden" />
            <Link to="/" className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">Zobacz Stronę</Link>
            <button onClick={props.onLogout} className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">Wyloguj</button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg mb-8">
          <h2 className="text-2xl font-bold mb-4">Witaj, Simon!</h2>
          <p className="text-gray-600 dark:text-gray-300">To jest Twój panel administratora. Tutaj możesz zarządzać treścią na swojej stronie.</p>
        </div>

        <div className="mb-8">
          <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-700 pb-4">
            <TabButton tab="about" label="O mnie" icon={<AboutIcon />} />
            <TabButton tab="projects" label="Projekty" icon={<ProjectsIcon />} />
            <TabButton tab="blog" label="Wpisy Blogowe" icon={<BlogIcon />} />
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
