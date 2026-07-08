import React, { useState } from 'react';
import { news } from '../data/mockData';
import { Search, ArrowRight, X } from 'lucide-react';

const News = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNews, setSelectedNews] = useState(null);

  const filteredNews = news.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-background min-h-screen pb-20 relative">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Latest News</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Read about the latest announcements, achievements, and news from our school.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Search */}
        <div className="max-w-md mx-auto mb-12 relative">
          <input 
            type="text" 
            placeholder="Search news..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-12 shadow-sm"
          />
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        </div>

        {filteredNews.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">No news found</h3>
            <p className="text-muted">Try adjusting your search term.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map(item => (
              <div key={item.id} className="card p-6 flex flex-col group cursor-pointer hover:-translate-y-1 transition-transform" onClick={() => setSelectedNews(item)}>
                <span className="text-accent text-sm font-bold mb-3">
                  {new Date(item.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{item.title}</h3>
                <p className="text-muted mb-6 flex-grow">{item.excerpt}</p>
                <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:text-accent transition-colors mt-auto">
                  Read Full Article <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b border-beige/40">
              <span className="text-accent font-bold text-sm">
                {new Date(selectedNews.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <button 
                onClick={() => setSelectedNews(null)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-background text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-8 max-h-[70vh] overflow-y-auto">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">{selectedNews.title}</h2>
              <div className="text-text leading-relaxed space-y-4">
                <p className="font-medium text-lg text-primary/80">{selectedNews.excerpt}</p>
                <p>{selectedNews.content}</p>
                <p>Curabitur blandit tempus porttitor. Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;
