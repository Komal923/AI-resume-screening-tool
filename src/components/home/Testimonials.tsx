
import React from 'react';
import { Star } from 'lucide-react';

// Testimonial data
const testimonials = [
  {
    content: "ResumeHub's AI matching transformed our hiring process. We reduced time-to-hire by 40% and found candidates with precisely the skills we needed.",
    author: "Sarah Johnson",
    role: "Head of Talent Acquisition, TechCorp",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    content: "The skill-matching algorithm is incredibly accurate. We're getting candidates who not only have the right experience but also align with our company culture.",
    author: "Michael Chen",
    role: "Recruiting Manager, Innovative Solutions",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    content: "As a candidate, I appreciate how ResumeHub highlights my relevant skills for each job. I'm getting interviews for positions that truly match my expertise.",
    author: "Emily Rodriguez",
    role: "Software Engineer",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/17.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Recruiters and Job Seekers
          </h2>
          <p className="text-foreground/70 text-lg">
            Hear what our users have to say about their experience with ResumeHub.
          </p>
        </div>
        
        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="glass rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i}
                    size={18}
                    className={i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}
                  />
                ))}
              </div>
              
              {/* Content */}
              <blockquote className="text-foreground mb-6">
                "{testimonial.content}"
              </blockquote>
              
              {/* Author */}
              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
