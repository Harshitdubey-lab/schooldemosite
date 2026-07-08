import React from 'react';
import { Target, Eye, BookOpen, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-primary text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Us</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Discover the history, mission, and vision of Swami Dayanand Sarswati Adarsh Higher Secondary School.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Intro */}
        <div className="max-w-4xl mx-auto mb-20 text-center">
          <h2 className="text-3xl font-serif font-bold text-primary mb-6">Welcome to Our School</h2>
          <p className="text-muted leading-relaxed text-lg mb-6">
            Located in the serene environment of Bhagwada, Madhya Pradesh, Swami Dayanand Sarswati Adarsh Higher Secondary School has been a pillar of educational excellence for over two decades. We believe in providing a learning environment that not only focuses on academic brilliance but also on the moral and physical development of our students.
          </p>
          <p className="text-muted leading-relaxed text-lg">
            Our state-of-the-art facilities, combined with a team of dedicated educators, ensure that every child who walks through our doors is given the opportunity to realize their full potential in a safe, nurturing, and digitally-enabled environment.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-beige/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-beige/20 rounded-bl-full -z-10"></div>
            <Target size={40} className="text-accent mb-6" />
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Mission</h3>
            <p className="text-muted leading-relaxed">
              To empower students with a holistic education that blends traditional Indian values with modern technological advancements. We strive to cultivate critical thinking, creativity, and a lifelong love for learning, preparing our students to be responsible global citizens.
            </p>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-beige/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-beige/20 rounded-bl-full -z-10"></div>
            <Eye size={40} className="text-accent mb-6" />
            <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Vision</h3>
            <p className="text-muted leading-relaxed">
              To be the leading educational institution in Madhya Pradesh, recognized for academic excellence and character building. We envision a community where every student is inspired to achieve their highest potential and contribute positively to society.
            </p>
          </div>
        </div>

        {/* Principal Message */}
        <div className="bg-primary rounded-3xl overflow-hidden shadow-xl mb-20">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/5 h-80 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&w=800&q=80" 
                alt="Principal" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-3/5 p-10 md:p-16 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-serif font-bold text-accent mb-2">Message from the Principal</h3>
              <h4 className="text-xl font-bold mb-6">Dr. R.K. Sharma</h4>
              <blockquote className="text-lg italic text-white/90 leading-relaxed mb-6">
                "Education is not just about the accumulation of knowledge, but the formation of character. At SDSAHSS, we are committed to providing an environment where traditional values meet modern educational practices. Our goal is to nurture well-rounded individuals who are ready to face the challenges of tomorrow."
              </blockquote>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h2 className="text-3xl font-serif font-bold text-primary mb-10 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <BookOpen size={28} />, title: "Quality Education", desc: "Uncompromising standards in teaching and learning methodologies." },
              { icon: <Heart size={28} />, title: "Discipline", desc: "Instilling a sense of responsibility, respect, and self-control." },
              { icon: <Target size={28} />, title: "Student Growth", desc: "Focusing on physical, mental, and emotional development." },
              { icon: <Eye size={28} />, title: "Digital Learning", desc: "Embracing technology to enhance educational outcomes." }
            ].map((val, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-beige/30 text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-primary mx-auto mb-6">
                  {val.icon}
                </div>
                <h4 className="text-lg font-bold text-primary mb-3">{val.title}</h4>
                <p className="text-sm text-muted">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
