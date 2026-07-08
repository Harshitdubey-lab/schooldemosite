import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { saveContact } from '../utils/storage';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    saveContact(data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-background min-h-screen pb-20">
      <div className="bg-primary text-white py-16 px-4 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Get in touch with us for any inquiries, feedback, or assistance. We are here to help.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-primary mb-8">Get In Touch</h2>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/30 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">School Campus</h4>
                <p className="text-muted leading-relaxed">
                  Swami Dayanand Sarswati Adarsh Higher Secondary School,<br />
                  Bhagwada, Madhya Pradesh,<br />
                  India - 461111
                </p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/30 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Phone</h4>
                <p className="text-muted leading-relaxed">+91 94254 76312</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/30 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Email</h4>
                <p className="text-muted leading-relaxed">info@demo.com</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-beige/30 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-primary mb-1">Working Hours</h4>
                <p className="text-muted leading-relaxed">Monday to Friday: 9:00 AM - 4:00 PM<br/>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-beige/30">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Send us a Message</h3>
              
              {submitted ? (
                <div className="bg-green-50 text-green-700 p-6 rounded-xl text-center border border-green-200">
                  <h4 className="font-bold text-lg mb-2">Message Sent Successfully!</h4>
                  <p>Thank you for reaching out. We will get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-text mb-2">Your Name *</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        {...register("name", { required: "Name is required" })}
                        className="input-field"
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text mb-2">Phone Number *</label>
                      <input 
                        type="tel" 
                        placeholder="+91"
                        {...register("phone", { required: "Phone is required" })}
                        className="input-field"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      {...register("email", { 
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                      })}
                      className="input-field"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-text mb-2">Message *</label>
                    <textarea 
                      rows="5"
                      placeholder="How can we help you?"
                      {...register("message", { required: "Message is required" })}
                      className="input-field resize-none"
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="btn-primary w-full py-3 text-lg flex items-center justify-center"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
          
        </div>

        {/* Map */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-lg border border-beige/30 h-[400px]">
          <iframe 
            title="School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117565.48512198083!2d77.5846174!3d22.7562645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397dcad935b0e035%3A0xc48c40dc6a41f8c1!2sSeoni%20Malwa%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
