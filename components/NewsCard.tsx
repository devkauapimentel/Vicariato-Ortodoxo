import React from 'react';
import { Post } from '../types';
import { ArrowRight, Calendar as CalendarIcon } from 'lucide-react';

interface NewsCardProps {
  post: Post;
  featured?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ post, featured = false }) => {
  const isNews = post.category === 'Notícia';
  
  return (
    <article 
      className={`
        group relative overflow-hidden rounded-2xl bg-surface transition-all duration-300 hover:shadow-luxury
        ${featured ? 'md:col-span-2 md:grid md:grid-cols-2 shadow-luxury' : 'shadow-sm border border-gray-100'}
      `}
    >
      {/* Image Section */}
      <div className={`relative overflow-hidden ${featured ? 'h-64 md:h-full' : 'h-52'}`}>
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80" />
        
        {/* Floating Tag */}
        <div className="absolute top-4 left-4">
          <span 
            className={`
              px-3 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full backdrop-blur-md shadow-sm text-white
              ${isNews ? 'bg-primary/90' : 'bg-purple-800/90'}
            `}
          >
            {post.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-3 font-medium">
            <CalendarIcon className="w-3 h-3 text-secondary" />
            <span className="uppercase tracking-wide">{post.date}</span>
          </div>

          <h3 className={`font-serif font-bold text-text mb-3 leading-tight group-hover:text-primary transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {post.title}
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto border-t border-gray-100 pt-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest">
                {post.author}
            </span>
            <button className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <ArrowRight className="w-4 h-4" />
            </button>
        </div>
      </div>
    </article>
  );
};