
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { motion } from "framer-motion";

// Add necessary type import for framer-motion
import { cn } from '@/lib/utils';

const Hero = () => {
  return (
    <section className="relative pt-24 md:pt-32 pb-20 md:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Small badge above title */}
          <div 
            className={cn(
              "inline-block animate-fade-in",
              "bg-secondary rounded-full py-1 px-3 text-xs font-medium text-foreground/80"
            )}
          >
            AI-powered resume matching
          </div>
          
          {/* Main title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold animate-slide-up">
            Connecting{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-light">
              perfect candidates
            </span>{' '}
            with recruiters
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto animate-slide-up animate-delay-100">
            Our advanced AI intelligently matches candidates with job opportunities based on skills,
            experience, and more. Save time, find quality.
          </p>
          
          {/* Call to action */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4 animate-fade-in animate-delay-200">
            <Link to="/auth?type=register">
              <Button size="lg" className="w-full sm:w-auto font-medium">
                Get Started
              </Button>
            </Link>
            <Link to="/demo">
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-medium">
                <Play className="mr-2 h-4 w-4" />
                View Demo
              </Button>
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div className="pt-12 animate-fade-in animate-delay-300">
            <p className="text-xs text-muted-foreground mb-4">TRUSTED BY INNOVATIVE COMPANIES</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
              {['Acme Inc', 'Globex', 'Soylent Corp', 'Initech', 'Umbrella'].map((company) => (
                <div key={company} className="text-foreground/40 font-medium text-sm">
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Preview image */}
        <div className="mt-16 md:mt-20 relative max-w-5xl mx-auto animate-fade-in animate-delay-400">
          <div className="rounded-xl overflow-hidden shadow-2xl border border-secondary">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" 
              alt="Resume Hub Dashboard Preview" 
              className="w-full"
            />
          </div>
          {/* Floating card */}
          <div className="absolute -top-6 -right-6 glass p-4 rounded-lg max-w-xs hidden md:block">
            <div className="flex items-start gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M20 6H4V18H20V6Z"></path>
                  <path d="M4 6L12 13L20 6"></path>
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-sm">Resume matched!</h4>
                <p className="text-foreground/70 text-xs mt-1">
                  New candidate with 94% match for Frontend Developer position.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
