import React, { useState } from 'react';
import { events } from '../data/mockData';
import { Calendar, MapPin, Clock } from 'lucide-react';
import clsx from 'clsx';

const Events = () => {
  const [filter, setFilter] = useState('upcoming');
  
  const filteredEvents = events.filter(e => e.type === filter);

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">School Events</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Stay updated with our upcoming activities, cultural programs, and sports events.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white p-1 rounded-full shadow-sm border border-beige/30">
            <button
              onClick={() => setFilter('upcoming')}
              className={clsx(
                "px-8 py-2.5 rounded-full text-sm font-bold transition-all",
                filter === 'upcoming' ? "bg-primary text-white shadow-md" : "text-text hover:text-primary"
              )}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setFilter('past')}
              className={clsx(
                "px-8 py-2.5 rounded-full text-sm font-bold transition-all",
                filter === 'past' ? "bg-primary text-white shadow-md" : "text-text hover:text-primary"
              )}
            >
              Past Events
            </button>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-beige/30">
            <Calendar size={64} className="mx-auto text-beige mb-4" />
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">No {filter} events found</h3>
            <p className="text-muted">Check back later for new event announcements.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-3xl shadow-sm border border-beige/30 overflow-hidden flex flex-col md:flex-row group hover:shadow-md transition-shadow">
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-4 py-2 rounded-xl shadow-lg text-center min-w-[70px]">
                    <span className="block text-primary font-bold text-2xl leading-none">
                      {new Date(event.date).getDate()}
                    </span>
                    <span className="block text-accent text-xs font-bold uppercase tracking-wider mt-1">
                      {new Date(event.date).toLocaleString('default', { month: 'short' })}
                    </span>
                  </div>
                </div>
                <div className="md:w-3/5 p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{event.title}</h3>
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted font-medium">
                    <div className="flex items-center gap-1.5">
                      <Clock size={16} className="text-accent" />
                      <span>10:00 AM - 02:00 PM</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={16} className="text-accent" />
                      <span>School Campus</span>
                    </div>
                  </div>
                  <p className="text-muted leading-relaxed mb-6">
                    {event.description}
                  </p>
                  <div>
                    <button className="btn-outline px-5 py-2 text-sm">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
