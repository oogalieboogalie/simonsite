
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import useLocalStorage from './hooks/useLocalStorage';
import { AboutData, BlogPost, Project } from './types';
import { INITIAL_ABOUT_DATA, INITIAL_BLOG_POSTS, INITIAL_PROJECTS } from './data/initialData';

function App() {
  const [aboutData, setAboutData] = useLocalStorage<AboutData>('aboutData', INITIAL_ABOUT_DATA);
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', INITIAL_PROJECTS);
  const [blogPosts, setBlogPosts] = useLocalStorage<BlogPost[]>('blogPosts', INITIAL_BLOG_POSTS);

  return (
    <HashRouter>
      <Routes>
        <Route 
          path="/" 
          element={<HomePage aboutData={aboutData} projects={projects} blogPosts={blogPosts} />} 
        />
        <Route 
          path="/admin" 
          element={
            <AdminPage
              aboutData={aboutData}
              setAboutData={setAboutData}
              projects={projects}
              setProjects={setProjects}
              blogPosts={blogPosts}
              setBlogPosts={setBlogPosts}
            />
          } 
        />
      </Routes>
    </HashRouter>
  );
}

export default App;
