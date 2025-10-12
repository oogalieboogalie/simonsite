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
        <h2 className="text-3xl md:text-4xl font-bold text-white">Zapiski zza Biurka</h2>
        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Przemyślenia na temat rzemiosła opowiadania historii, napięcia i cieni pomiędzy.</p>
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
