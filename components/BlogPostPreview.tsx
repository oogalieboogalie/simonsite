import React from 'react';
import { BlogPost } from '../types';

interface BlogPostPreviewProps {
  post: BlogPost;
  onReadMore: () => void;
}

const BlogPostPreview: React.FC<BlogPostPreviewProps> = ({ post, onReadMore }) => {
  return (
    <article className="group cursor-pointer" onClick={onReadMore}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1 overflow-hidden rounded-lg">
          <img src={post.featuredImageUrl} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="md:col-span-2">
          <p className="text-sm text-gray-400 mb-2">
            {post.publishDate} &middot; {post.readTime} min. lektury
          </p>
          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-red-500 transition-colors">
            {post.title}
          </h3>
          <p className="text-gray-300 mb-4 leading-relaxed">{post.excerpt}</p>
          <button className="font-semibold text-red-500 group-hover:underline">
            Czytaj Dalej &rarr;
          </button>
        </div>
      </div>
    </article>
  );
};

export default BlogPostPreview;
