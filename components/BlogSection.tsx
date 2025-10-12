import React from 'react';
import { BlogPost } from '../types';
import BlogPostPreview from './BlogPostPreview';

interface BlogSectionProps {
  posts: BlogPost[];
  onPostSelect: (post: BlogPost) => void;
}

const BlogSection: React.FC<BlogSectionProps> = ({ posts, onPostSelect }) => {
  return (
    <section id="blog" className="py-20 md:py-28">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Dispatches from the Desk</h2>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Musings on the craft of storytelling, suspense, and the shadows in between.</p>
      </div>
      <div className="space-y-12">
        {posts.map(post => (
          <BlogPostPreview key={post.id} post={post} onReadMore={() => onPostSelect(post)} />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;