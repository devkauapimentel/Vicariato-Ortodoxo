import React from 'react';
import { MOCK_POSTS } from '../constants';
import { NewsCard } from '../components/NewsCard';
import { ChevronRight } from 'lucide-react';

const Home: React.FC = () => {
  // Select the first post as the highlight for the Mobile Hero
  const heroPost = MOCK_POSTS[0];
  const gridPosts = MOCK_POSTS; // In a real app, maybe slice the array

  return (
    <div className="flex flex-col">
      
      {/* --- HERO SECTION (Mobile Only) --- */}
      <section className="md:hidden relative h-[70vh] w-full overflow-hidden">
        {/* Background Image */}
        <img 
          src={heroPost.imageUrl} 
          alt="Hero Cover" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/90" />
        
        {/* Top Branding (Absolute) */}
        <div className="absolute top-8 left-0 right-0 text-center z-10">
            <h1 className="font-serif text-2xl text-white font-bold drop-shadow-md">Vicariato Ortodoxo</h1>
            <p className="text-secondary text-xs uppercase tracking-[0.3em] font-medium mt-1">Antioquino • Rio de Janeiro</p>
        </div>

        {/* Floating Glass Card (Content) */}
        <div className="absolute bottom-6 left-4 right-4 z-20">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-white shadow-glass">
            <div className="flex items-center gap-2 mb-2">
                <span className="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    Destaque
                </span>
                <span className="text-xs text-gray-200">{heroPost.date}</span>
            </div>
            <h2 className="font-serif text-xl font-bold leading-tight mb-2">
              {heroPost.title}
            </h2>
            <p className="text-sm text-gray-200 line-clamp-2 opacity-90">
                {heroPost.excerpt}
            </p>
            <div className="mt-4 flex items-center text-secondary text-xs font-bold uppercase tracking-wider gap-1">
                Ler Matéria <ChevronRight className="w-3 h-3" />
            </div>
          </div>
        </div>
      </section>

      {/* --- DESKTOP HERO / SPACER --- */}
      {/* Only visible on Desktop to provide a nice title header before grid */}
      <section className="hidden md:block pt-12 pb-8 px-6 container mx-auto max-w-6xl">
        <div className="flex items-end justify-between border-b border-secondary/30 pb-4">
            <div>
                <span className="text-secondary font-bold uppercase tracking-widest text-sm block mb-1">Atualizações</span>
                <h2 className="font-serif text-4xl font-bold text-primary">Últimas Notícias</h2>
            </div>
            <button className="text-sm font-medium text-gray-500 hover:text-primary transition-colors flex items-center gap-1">
                Ver arquivo completo <ChevronRight className="w-4 h-4" />
            </button>
        </div>
      </section>

      {/* --- NEWS GRID (Shared) --- */}
      <section className="px-4 py-8 md:px-6 md:py-8 container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {gridPosts.map((post, index) => (
                <NewsCard 
                    key={post.id} 
                    post={post} 
                    featured={index === 0 && window.innerWidth >= 768} // Feature first post only on desktop logic simulation
                />
            ))}
        </div>
      </section>

      {/* --- LITURGICAL QUOTE (Decorative) --- */}
      <section className="py-16 bg-primary text-white text-center px-6 mt-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
             style={{backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`}} 
        />
        <div className="max-w-2xl mx-auto relative z-10">
            <span className="text-secondary font-serif text-4xl block mb-4">“</span>
            <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-white/90">
                A Igreja é o hospital das almas, onde o doente recupera a saúde e o perdido encontra o caminho.
            </p>
            <span className="block mt-6 text-sm font-bold uppercase tracking-widest text-secondary">
                São João Crisóstomo
            </span>
        </div>
      </section>

    </div>
  );
};

export default Home;