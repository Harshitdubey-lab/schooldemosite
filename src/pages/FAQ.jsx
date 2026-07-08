import React, { useState } from 'react';
import { faqs } from '../data/mockData';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Find answers to common questions about admissions, school timings, and more.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={clsx(
                  "bg-white rounded-2xl border transition-all duration-300 overflow-hidden",
                  isOpen ? "border-accent shadow-md" : "border-beige/50 hover:border-accent/50 shadow-sm"
                )}
              >
                <button
                  className="w-full text-left p-6 flex justify-between items-center gap-4 focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <h3 className={clsx(
                    "text-lg font-bold pr-8 transition-colors",
                    isOpen ? "text-primary" : "text-text"
                  )}>
                    {faq.question}
                  </h3>
                  <div className={clsx(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300",
                    isOpen ? "bg-accent text-white rotate-180" : "bg-beige/30 text-primary"
                  )}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                
                <div 
                  className={clsx(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="p-6 pt-0 text-muted leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-muted mb-4">Still have questions?</p>
          <a href="/contact" className="btn-primary inline-block">Contact Us</a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
