import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, FileText, Phone, Menu } from 'lucide-react';
import clsx from 'clsx';

const BottomNav = ({ onMenuClick }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-beige/40 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-[100] pb-safe">
      <div className="flex justify-around items-center h-16 px-2">
        <Link 
          to="/" 
          className={clsx(
            "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
            isActive('/') ? "text-primary font-bold" : "text-muted hover:text-primary"
          )}
        >
          <div className={clsx("p-1.5 rounded-full transition-colors", isActive('/') ? "bg-primary/10 text-primary" : "")}>
             <Home size={22} />
          </div>
          <span className="text-[10px] uppercase tracking-wider">Home</span>
        </Link>

        <Link 
          to="/admission" 
          className={clsx(
            "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
            isActive('/admission') ? "text-primary font-bold" : "text-muted hover:text-primary"
          )}
        >
          <div className={clsx("p-1.5 rounded-full transition-colors", isActive('/admission') ? "bg-primary/10 text-primary" : "")}>
             <FileText size={22} />
          </div>
          <span className="text-[10px] uppercase tracking-wider">Apply</span>
        </Link>

        <Link 
          to="/contact" 
          className={clsx(
            "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
            isActive('/contact') ? "text-primary font-bold" : "text-muted hover:text-primary"
          )}
        >
           <div className={clsx("p-1.5 rounded-full transition-colors", isActive('/contact') ? "bg-primary/10 text-primary" : "")}>
             <Phone size={22} />
          </div>
          <span className="text-[10px] uppercase tracking-wider">Contact</span>
        </Link>

        <button 
          onClick={onMenuClick}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 text-muted hover:text-primary transition-colors focus:outline-none"
        >
          <div className="p-1.5 rounded-full">
            <Menu size={22} />
          </div>
          <span className="text-[10px] uppercase tracking-wider">Menu</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;
