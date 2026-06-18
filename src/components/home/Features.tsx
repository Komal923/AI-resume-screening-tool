
import React from 'react';
import { ArrowUpRight, FileText, Search, BarChart, UserCheck, Zap, Brain, Briefcase, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

// Define the feature items
const features = [
  {
    title: 'Smart Resume Parsing',
    description: 'Our AI automatically extracts key information from resumes in multiple formats (PDF, DOCX) with high accuracy.',
    icon: FileText,
    color: 'bg-blue-50 text-blue-500 dark:bg-blue-900/30 dark:text-blue-400',
    link: '/job-match',
  },
  {
    title: 'Intelligent Matching',
    description: 'Algorithm analyzes skills, experience, education, and job requirements to provide the best candidate matches.',
    icon: Search,
    color: 'bg-green-50 text-green-500 dark:bg-green-900/30 dark:text-green-400',
    link: '/job-match',
  },
  {
    title: 'AI Job Recommendations',
    description: 'Get AI-powered job recommendations based on your skills, experience, and career interests.',
    icon: Briefcase,
    color: 'bg-yellow-50 text-yellow-500 dark:bg-yellow-900/30 dark:text-yellow-400',
    link: '/job-match',
  },
  {
    title: 'Light & Dark Mode',
    description: 'Switch between light and dark themes to reduce eye strain during long recruiting sessions and match your preference.',
    icon: Sun,
    color: 'bg-purple-50 text-purple-500 dark:bg-purple-900/30 dark:text-purple-400',
  },
  {
    title: 'Fast Processing',
    description: 'Analyze hundreds of resumes in seconds, allowing you to focus on the best candidates immediately.',
    icon: Zap, 
    color: 'bg-indigo-50 text-indigo-500 dark:bg-indigo-900/30 dark:text-indigo-400',
  },
  {
    title: 'AI-Powered Insights',
    description: 'Get AI recommendations on candidate fit, potential interview questions, and skill gaps.',
    icon: Brain,
    color: 'bg-pink-50 text-pink-500 dark:bg-pink-900/30 dark:text-pink-400',
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Advanced Features for Modern Recruitment
          </h2>
          <p className="text-foreground/70 text-lg">
            Our platform combines cutting-edge AI with intuitive design to transform your recruiting process.
          </p>
        </div>
        
        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 bg-card rounded-lg border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon size={24} />
              </div>
              
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-foreground/70 mb-4">
                {feature.description}
              </p>
              
              {feature.link ? (
                <Link 
                  to={feature.link} 
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary-dark"
                >
                  Try it now <ArrowUpRight size={16} className="ml-1" />
                </Link>
              ) : (
                <a 
                  href="#" 
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary-dark"
                >
                  Learn more <ArrowUpRight size={16} className="ml-1" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
