import React, { useState } from 'react';
import { teachers } from '../data/mockData';
import { Filter } from 'lucide-react';
import clsx from 'clsx';

const Teachers = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const departments = ['All', ...new Set(teachers.map(t => t.department))];
  
  const filteredTeachers = activeFilter === 'All' 
    ? teachers 
    : teachers.filter(t => t.department === activeFilter);

  return (
    <div className="bg-background min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Faculty</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Meet our team of experienced, dedicated, and highly qualified educators who are committed to shaping the future of our students.
        </p>
      </div>

      <div className="container mx-auto px-4">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Filter size={20} />
            <span>Filter by Department:</span>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {departments.map(dept => (
              <button
                key={dept}
                onClick={() => setActiveFilter(dept)}
                className={clsx(
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  activeFilter === dept 
                    ? "bg-accent text-white shadow-md" 
                    : "bg-white text-text border border-beige/60 hover:border-accent"
                )}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Teacher Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeachers.map(teacher => (
            <div key={teacher.id} className="card group text-center p-6">
              <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img 
                  src={teacher.image} 
                  alt={teacher.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-bold text-primary mb-1">{teacher.name}</h3>
              <p className="text-accent font-medium text-sm mb-3">{teacher.subject}</p>
              <div className="w-12 h-1 bg-beige mx-auto mb-4 rounded-full"></div>
              <p className="text-muted text-sm">{teacher.qualification}</p>
              <p className="text-xs text-muted/60 uppercase tracking-wider mt-2 font-bold">{teacher.department}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teachers;
