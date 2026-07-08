import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ChevronRight, Globe, Hash, Camera, Briefcase } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* About */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary font-serif font-bold text-xl shadow-md">
                SD
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-base md:text-lg text-white leading-tight">
                  Swami Dayanand Sarswati
                </span>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Committed to providing quality education, fostering discipline, and nurturing student growth in a modern digital learning environment.
            </p>
            <div className="flex gap-3 mt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Globe size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Hash size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Camera size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Briefcase size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'About Us', 'Teachers', 'Gallery', 'Events', 'News'].map((link) => (
                <li key={link}>
                  <Link to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`} className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                    <ChevronRight size={14} className="text-accent" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Zone */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Student Zone
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link to="/admission" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                  <ChevronRight size={14} className="text-accent" />
                  Online Admission
                </Link>
              </li>
              <li>
                <Link to="/student/result" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                  <ChevronRight size={14} className="text-accent" />
                  Exam Results
                </Link>
              </li>
              <li>
                <Link to="/student/admit-card" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                  <ChevronRight size={14} className="text-accent" />
                  Admit Card
                </Link>
              </li>
              <li>
                <Link to="/student/certificate" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                  <ChevronRight size={14} className="text-accent" />
                  Certificates
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-white/80 hover:text-accent transition-colors flex items-center gap-2 text-sm">
                  <ChevronRight size={14} className="text-accent" />
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-accent"></span>
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-white/80 text-sm">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>Bhagwada, Madhya Pradesh, India</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 text-sm">
                <Phone size={18} className="text-accent shrink-0" />
                <span>+91 94254 76312</span>
              </li>
              <li className="flex items-center gap-3 text-white/80 text-sm">
                <Mail size={18} className="text-accent shrink-0" />
                <span>info@demo.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} Swami Dayanand Sarswati Adarsh Higher Secondary School. All Rights Reserved.
          </p>
          <div className="flex gap-4 text-white/60 text-sm">
            <Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
