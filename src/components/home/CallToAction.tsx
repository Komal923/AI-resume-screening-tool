
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from 'lucide-react';

const CallToAction = () => {
  const benefits = [
    "AI-powered resume matching",
    "Save hours of manual resume screening",
    "Find the perfect candidates faster",
    "Improve hiring quality with data-driven decisions",
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative rounded-2xl overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark"></div>
          
          {/* Content */}
          <div className="relative p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to transform your recruitment process?
                </h2>
                <p className="text-white/80 text-lg mb-8">
                  Join thousands of recruiters and candidates who are already benefiting from our AI-powered platform.
                </p>
                
                {/* Benefits list */}
                <ul className="space-y-3 mb-8">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 size={20} className="text-white mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-white/90">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Call to action buttons */}
                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                  <Link to="/auth?type=register">
                    <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-medium">
                      Get Started for Free
                    </Button>
                  </Link>
                  <Link to="/contact-sales">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10 font-medium">
                      Contact Sales
                    </Button>
                  </Link>
                </div>
              </div>
              
              {/* Stats or image */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "40%", text: "Reduction in time-to-hire" },
                  { number: "75%", text: "More relevant candidates" },
                  { number: "89%", text: "Recruiter satisfaction" },
                  { number: "24/7", text: "AI-powered support" },
                ].map((stat, index) => (
                  <div key={index} className="glass bg-white/10 p-6 rounded-lg">
                    <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</p>
                    <p className="text-white/80">{stat.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
