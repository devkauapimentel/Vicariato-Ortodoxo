import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Home, Calendar, FileText, Settings, Cross } from 'lucide-react';
import { NavItem } from '../types';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Blog', path: '/blog', icon: FileText },
  { label: 'Calendário', path: '/calendar', icon: Calendar },
  { label: 'Admin', path: '/admin', icon: Settings },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isCurrent = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <div className="min-h-screen bg-background text-text font-sans selection:bg-primary selection:text-white">
      
      {/* --- DESKTOP HEADER (Sticky) --- */}
      <header className="hidden md:flex sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-secondary/20 shadow-sm h-20 items-center px-8 transition-all duration-300">
        <div className="container mx-auto flex justify-between items-center max-w-6xl">
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-secondary border border-secondary shadow-md">
              <Cross className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <h1 className="font-serif text-lg font-bold text-primary leading-tight tracking-wide">VICARIATO ORTODOXO</h1>
              <span className="text-xs uppercase tracking-[0.2em] text-secondary font-medium">Rio de Janeiro</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  text-sm font-medium tracking-wide transition-colors duration-200
                  ${isActive ? 'text-primary font-semibold' : 'text-gray-500 hover:text-secondary'}
                `}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="pb-24 md:pb-12 min-h-screen">
        {children}
      </main>

      {/* --- MOBILE BOTTOM NAV (Fixed) --- */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-white/90 backdrop-blur-lg border-t border-gray-200 z-50 flex items-center justify-between px-6 pb-2 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        
        {/* Left Actions */}
        <div className="flex gap-8">
           <NavLink 
            to="/blog" 
            className={`flex flex-col items-center gap-1 ${isCurrent('/blog') ? 'text-primary' : 'text-gray-400'}`}
           >
             <FileText className="w-6 h-6" strokeWidth={isCurrent('/blog') ? 2.5 : 1.5} />
             <span className="text-[10px] font-medium">Blog</span>
           </NavLink>
           <NavLink 
            to="/calendar" 
            className={`flex flex-col items-center gap-1 ${isCurrent('/calendar') ? 'text-primary' : 'text-gray-400'}`}
           >
             <Calendar className="w-6 h-6" strokeWidth={isCurrent('/calendar') ? 2.5 : 1.5} />
             <span className="text-[10px] font-medium">Calendário</span>
           </NavLink>
        </div>

        {/* Center Floating Button (HOME) */}
        <div className="relative -top-8">
          <button 
            onClick={() => navigate('/')}
            className="w-16 h-16 rounded-full bg-white/40 backdrop-blur-md border border-white/50 shadow-glass flex items-center justify-center transform transition-transform active:scale-95 ring-4 ring-background"
          >
             <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-[#5a1515] flex items-center justify-center text-secondary shadow-lg">
                <Cross className="w-7 h-7" strokeWidth={2} />
             </div>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex gap-8">
          <button className="flex flex-col items-center gap-1 text-gray-400">
             {/* Mock placeholder for a secondary feature like 'Donate' or 'Search' */}
             <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center">
                 <span className="text-xs">?</span>
             </div>
             <span className="text-[10px] font-medium">Ajuda</span>
          </button>
           <NavLink 
            to="/admin" 
            className={`flex flex-col items-center gap-1 ${isCurrent('/admin') ? 'text-primary' : 'text-gray-400'}`}
           >
             <Settings className="w-6 h-6" strokeWidth={isCurrent('/admin') ? 2.5 : 1.5} />
             <span className="text-[10px] font-medium">Admin</span>
           </NavLink>
        </div>

      </nav>
    </div>
  );
};