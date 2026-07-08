import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Clock, Menu, X, ChevronDown, User, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import BottomNav from './BottomNav';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isStudentOpen, setIsStudentOpen] = useState(false);
  const location = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Teachers', path: '/teachers' },
    { name: 'Events', path: '/events' },
    { name: 'News', path: '/news' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const studentLinks = [
    { name: 'Online Admission', path: '/admission' },
    { name: 'Exam Results', path: '/student/result' },
    { name: 'Admit Card', path: '/student/admit-card' },
    { name: 'Certificates', path: '/student/certificate' },
  ];

  return (
    <>
      <header className="w-full z-40 sticky top-0 bg-background/95 backdrop-blur-sm shadow-sm transition-all">
        {/* Top Bar */}
        <div className="bg-primary text-white py-2 text-sm">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-xs md:text-sm">
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-accent" />
                <span>Mon - Fri, 9AM - 4PM</span>
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-1.5">
                <Phone size={14} className="text-accent" />
                <span>+91 94254 76312</span>
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-1.5 hidden lg:flex">
                <Mail size={14} className="text-accent" />
                <span>info@demo.com</span>
              </div>
            </div>
            <Link 
              to="/admin" 
              className="flex items-center gap-1.5 hover:text-accent transition-colors text-xs md:text-sm font-medium"
            >
              <User size={14} />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>

        {/* Main Nav */}
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 z-50">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold text-xl md:text-2xl shadow-md">
                SD
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-base md:text-lg text-primary leading-tight">
                  Swami Dayanand Sarswati
                </span>
                <span className="text-[10px] md:text-xs text-muted font-medium tracking-wide uppercase">
                  Adarsh Hr. Sec. School
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.slice(0, 4).map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "text-sm font-bold transition-colors hover:text-accent",
                    isActive(link.path) ? "text-accent" : "text-text"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Dropdown */}
              <div 
                className="relative group"
                onMouseEnter={() => setIsStudentOpen(true)}
                onMouseLeave={() => setIsStudentOpen(false)}
              >
                <button className={clsx(
                  "flex items-center gap-1 text-sm font-bold transition-colors hover:text-accent",
                  studentLinks.some(l => isActive(l.path)) ? "text-accent" : "text-text"
                )}>
                  Student Zone <ChevronDown size={14} />
                </button>
                
                {isStudentOpen && (
                  <div className="absolute top-full left-0 mt-2 w-52 bg-white shadow-xl rounded-xl py-2 border border-beige/30 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    {studentLinks.map((link) => (
                      <Link
                        key={link.name}
                        to={link.path}
                        className={clsx(
                          "block px-5 py-2.5 text-sm font-medium transition-colors hover:bg-background hover:text-accent",
                          isActive(link.path) ? "text-accent bg-background" : "text-text"
                        )}
                        onClick={() => setIsStudentOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {navLinks.slice(4).map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "text-sm font-bold transition-colors hover:text-accent",
                    isActive(link.path) ? "text-accent" : "text-text"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              
              <Link to="/admission" className="btn-primary ml-2 py-2 px-6 text-sm whitespace-nowrap">
                Admission Open
              </Link>
            </nav>
            
            {/* Mobile Menu Button - Optional since we have Bottom Nav, but good for tablets */}
            <button 
              className="hidden md:flex lg:hidden text-primary p-2 focus:outline-none"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Nav for Mobile */}
      <BottomNav onMenuClick={() => setIsOpen(true)} />

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[110] transition-opacity"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Mobile Drawer Menu */}
      <div 
        className={clsx(
          "fixed top-0 right-0 h-full w-[85vw] max-w-sm bg-background shadow-2xl z-[120] transform transition-transform duration-300 ease-in-out flex flex-col overflow-y-auto",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex justify-between items-center p-6 border-b border-beige/30">
          <div className="font-serif font-bold text-xl text-primary">Menu</div>
          <button 
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 flex items-center justify-center bg-beige/30 rounded-full text-primary hover:bg-beige/60 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col p-4">
          <div className="mb-4">
            <h4 className="text-xs font-bold text-muted uppercase tracking-widest px-4 mb-2">Main Links</h4>
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-colors",
                    isActive(link.path) ? "bg-primary/5 text-primary" : "text-text hover:bg-white"
                  )}
                >
                  {link.name}
                  <ChevronRight size={16} className={isActive(link.path) ? "text-primary" : "text-muted"} />
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-xs font-bold text-muted uppercase tracking-widest px-4 mb-2">Student Zone</h4>
            <div className="flex flex-col gap-1 bg-white rounded-2xl border border-beige/30 p-2 shadow-sm">
              {studentLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "flex items-center px-4 py-3 rounded-xl font-bold text-sm transition-colors",
                    isActive(link.path) ? "bg-primary text-white" : "text-text hover:bg-background"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="mt-auto px-4 pb-8 pt-4">
            <Link 
              to="/admission" 
              className="btn-primary w-full text-center py-4 text-lg font-bold shadow-xl"
            >
              Admission Open
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
