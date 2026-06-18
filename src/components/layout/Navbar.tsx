
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X, Play } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // Check if user is on the auth page
  const isAuthPage = location.pathname === '/auth';
  
  // Update isScrolled state based on window scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm dark:bg-gray-900/80' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 font-semibold text-lg"
          >
            <span className="text-primary text-xl">Huzainya</span>
            <span className="text-foreground">Resume</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/features" 
              className={`text-foreground/80 hover:text-primary transition-colors ${
                location.pathname === '/features' ? 'text-primary' : ''
              }`}
            >
              Features
            </Link>
            <Link 
              to="/pricing" 
              className={`text-foreground/80 hover:text-primary transition-colors ${
                location.pathname === '/pricing' ? 'text-primary' : ''
              }`}
            >
              Pricing
            </Link>
            <Link 
              to="/about" 
              className={`text-foreground/80 hover:text-primary transition-colors ${
                location.pathname === '/about' ? 'text-primary' : ''
              }`}
            >
              About
            </Link>
            <Link 
              to="/demo" 
              className={`text-foreground/80 hover:text-primary transition-colors ${
                location.pathname === '/demo' ? 'text-primary font-medium' : ''
              }`}
            >
              <span className="flex items-center">
                <Play size={16} className="mr-1" />
                Demo
              </span>
            </Link>
          </nav>
          
          {/* Call to Action Buttons */}
          {!isAuthPage && (
            <div className="hidden md:flex items-center space-x-4">
              <ThemeToggle />
              <Link to="/auth">
                <Button variant="outline" className="font-medium">
                  Sign In
                </Button>
              </Link>
              <Link to="/auth?type=register">
                <Button className="font-medium">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
          
          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <ThemeToggle />
            <button 
              className="p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <Link 
              to="/" 
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/features" 
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              to="/pricing" 
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link 
              to="/about" 
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/demo" 
              className="block py-2 text-foreground/80 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="flex items-center">
                <Play size={16} className="mr-1" />
                Demo
              </span>
            </Link>
            
            {!isAuthPage && (
              <div className="pt-4 space-y-2">
                <Link 
                  to="/auth"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button variant="outline" className="w-full font-medium">
                    Sign In
                  </Button>
                </Link>
                <Link 
                  to="/auth?type=register"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full font-medium">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
