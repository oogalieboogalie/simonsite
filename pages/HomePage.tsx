import React, { useState } from 'react';
import Header from '../components/Header';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import BlogSection from '../components/BlogSection';
import Footer from '../components/Footer';
import BlogPostModal from '../components/BlogPostModal';
import { AboutData, BlogPost, Project } from '../types';

interface HomePageProps {
  aboutData: AboutData;
  projects: Project[];
  blogPosts: BlogPost[];
}

const HomePage: React.FC<HomePageProps> = ({ aboutData, projects, blogPosts }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="bg-gray-900 text-gray-200 min-h-screen font-sans">
      <Header creatorName={aboutData.name} />
      <main className="container mx-auto px-4 md:px-8 lg:px-16">
        <AboutSection data={aboutData} />
        <ProjectsSection projects={projects} />
        <BlogSection posts={blogPosts.slice(0, 3)} onPostSelect={setSelectedPost} />
      </main>
      <Footer creatorName={aboutData.name} />
      {selectedPost && <BlogPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </div>
  );
};

export default HomePage;