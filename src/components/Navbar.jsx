import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Clock, Menu, X, ChevronDown, User } from 'lucide-react';
import clsx from 'clsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isStudentOpen, setIsStudentOpen] = useState(false);
  const location = useLocation();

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
    <header className="w-full z-50 sticky top-0 bg-background/95 backdrop-blur-sm shadow-sm">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-xs md:text-sm">
            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-accent" />
              <span>Mon to Fri, 9AM - 4PM, Sunday Closed</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-1.5">
              <Phone size={14} className="text-accent" />
              <span>+91 94254 76312</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-white/30"></div>
            <div className="flex items-center gap-1.5">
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
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center text-white font-serif font-bold text-xl md:text-2xl shadow-md">
              SD
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base md:text-lg text-primary leading-tight">
                Swami Dayanand Sarswati
              </span>
              <span className="text-xs text-muted font-medium tracking-wide uppercase">
                Adarsh Higher Secondary School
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
                  "text-sm font-medium transition-colors hover:text-accent",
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
                "flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent",
                studentLinks.some(l => isActive(l.path)) ? "text-accent" : "text-text"
              )}>
                Student Zone <ChevronDown size={14} />
              </button>
              
              {isStudentOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-xl py-2 border border-beige/30 overflow-hidden">
                  {studentLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className={clsx(
                        "block px-4 py-2 text-sm transition-colors hover:bg-background hover:text-accent",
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
                  "text-sm font-medium transition-colors hover:text-accent",
                  isActive(link.path) ? "text-accent" : "text-text"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <Link to="/admission" className="btn-primary ml-2 py-2 px-5 text-sm">
              Admission Open
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-primary p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-beige shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col py-4 px-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  "text-base font-medium py-2 border-b border-background transition-colors",
                  isActive(link.path) ? "text-accent" : "text-text"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-beige/50">
              <span className="text-xs font-bold text-muted uppercase tracking-wider">Student Zone</span>
              {studentLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "text-base font-medium py-2 pl-4 border-b border-background transition-colors",
                    isActive(link.path) ? "text-accent" : "text-text"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link 
              to="/admission" 
              className="btn-primary text-center mt-4"
              onClick={() => setIsOpen(false)}
            >
              Admission Open
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
