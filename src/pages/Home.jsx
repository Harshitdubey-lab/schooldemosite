import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy, Monitor } from 'lucide-react';
import { events } from '../data/mockData';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-[90vh] bg-primary flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80" 
            alt="School Campus" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-accent/20 text-accent font-medium text-sm mb-4 border border-accent/30">
              Welcome to Excellence
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white font-bold leading-tight mb-6">
              Empowering Minds, <br/>
              <span className="text-accent">Shaping Futures.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
              Swami Dayanand Sarswati Adarsh Higher Secondary School in Bhagwada, Madhya Pradesh provides holistic education blending traditional values with modern digital learning.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admission" className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
                Online Admission <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="btn-secondary text-lg px-8 py-3">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 -mt-12 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Monitor size={32} />, title: "Online Classes", desc: "Interactive digital learning platforms for continuous education." },
              { icon: <Trophy size={32} />, title: "Scholarships", desc: "Merit-based scholarships to support and encourage bright minds." },
              { icon: <BookOpen size={32} />, title: "Modern Library", desc: "Vast collection of physical and digital resources." },
              { icon: <Users size={32} />, title: "Expert Teachers", desc: "Highly qualified and experienced faculty members." }
            ].map((item, index) => (
              <div key={index} className="card p-8 bg-white border-b-4 border-accent">
                <div className="w-14 h-14 bg-beige/30 rounded-xl flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80" 
                  alt="Students Learning" 
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-lg border border-beige/40 max-w-xs hidden md:block">
                  <h4 className="font-serif text-3xl text-primary font-bold mb-1">25+</h4>
                  <p className="text-muted text-sm font-medium">Years of Educational Excellence</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
                Nurturing Potential in the Heart of Bhagwada
              </h2>
              <p className="text-muted mb-6 leading-relaxed">
                Founded with a vision to provide accessible, high-quality education, Swami Dayanand Sarswati Adarsh Higher Secondary School stands as a beacon of learning in Madhya Pradesh. We focus on academic excellence, character building, and physical development.
              </p>
              <ul className="flex flex-col gap-4 mb-8">
                {[
                  "Holistic approach to education",
                  "State-of-the-art infrastructure",
                  "Focus on values and discipline",
                  "Comprehensive sports and extracurriculars"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-text font-medium">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <div className="w-2 h-2 rounded-full bg-accent"></div>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-outline inline-block">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "1500+", label: "Students Enrolled" },
              { number: "50+", label: "Expert Faculty" },
              { number: "100%", label: "Passing Rate" },
              { number: "25+", label: "Years Experience" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-4xl md:text-5xl font-serif font-bold text-accent mb-2">{stat.number}</span>
                <span className="text-white/80 font-medium uppercase tracking-wider text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News & Events Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-accent font-medium uppercase tracking-wider text-sm mb-2 block">Updates</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Latest News & Events</h2>
            </div>
            <Link to="/events" className="text-primary font-medium hover:text-accent flex items-center gap-1 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.slice(0, 3).map(event => (
              <div key={event.id} className="card group">
                <div className="relative h-48 overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary">
                    {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-2 line-clamp-1 group-hover:text-accent transition-colors">{event.title}</h3>
                  <p className="text-muted text-sm line-clamp-2 mb-4">{event.description}</p>
                  <Link to="/events" className="text-sm font-bold text-primary hover:text-accent flex items-center gap-1">
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
