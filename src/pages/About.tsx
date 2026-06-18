
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Brain, Users, Search, CheckCircle, ShieldCheck, Globe, TrendingUp, Briefcase } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">About Huzainya Resume Screening Tool</h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              An innovative AI-powered recruitment platform designed to help businesses and HR professionals 
              find the right talent faster and smarter.
            </p>
          </div>
        </section>

        {/* Main content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg mb-6">
                  Our platform automates resume screening, ranking, and job matching using advanced 
                  Machine Learning (ML) and Natural Language Processing (NLP). We're dedicated to 
                  transforming the way organizations find and hire talent.
                </p>
                
                <div className="space-y-8 mt-10">
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-3 rounded-full mr-4">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                      <p className="text-foreground/70">
                        To simplify and accelerate the hiring process by leveraging AI-powered solutions
                        that enhance recruiter efficiency and decision-making.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 p-3 rounded-full mr-4">
                      <TrendingUp className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                      <p className="text-foreground/70">
                        To create an intelligent, bias-free, and data-driven recruitment ecosystem
                        that helps businesses identify the best candidates effortlessly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative p-8 border border-border rounded-xl bg-card shadow-md">
                <h2 className="text-2xl font-bold mb-6">Why Choose Huzainya?</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">AI-Powered Resume Screening</h4>
                      <p className="text-sm text-foreground/70">
                        Process thousands of resumes in seconds
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Smart Job Matching</h4>
                      <p className="text-sm text-foreground/70">
                        Matches candidates with the best-fit jobs
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Advanced Skill Extraction</h4>
                      <p className="text-sm text-foreground/70">
                        Identifies key qualifications, experience, and expertise
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Recruiter Dashboard</h4>
                      <p className="text-sm text-foreground/70">
                        Provides a seamless resume management system
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium">Secure & Scalable</h4>
                      <p className="text-sm text-foreground/70">
                        Cloud-based, GDPR-compliant data protection
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Team/Platform section */}
        <section className="py-12 md:py-16 bg-secondary/30">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-12 text-center">
              Our Platform Benefits
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="glass p-6 rounded-lg">
                <div className="bg-primary/10 p-3 rounded-full w-fit mb-4">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI-Driven Analysis</h3>
                <p className="text-foreground/70">
                  Our advanced algorithms analyze resumes with precision, extracting relevant skills and experience.
                </p>
              </div>
              
              <div className="glass p-6 rounded-lg">
                <div className="bg-primary/10 p-3 rounded-full w-fit mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">HR Team Efficiency</h3>
                <p className="text-foreground/70">
                  Reduce screening time by 80% and allow HR teams to focus on strategic recruitment tasks.
                </p>
              </div>
              
              <div className="glass p-6 rounded-lg">
                <div className="bg-primary/10 p-3 rounded-full w-fit mb-4">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Intelligent Matching</h3>
                <p className="text-foreground/70">
                  Our matching algorithm considers both hard skills and cultural fit for optimal placements.
                </p>
              </div>
              
              <div className="glass p-6 rounded-lg">
                <div className="bg-primary/10 p-3 rounded-full w-fit mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Talent Access</h3>
                <p className="text-foreground/70">
                  Break geographical barriers and find the best talent from around the world.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
