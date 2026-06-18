
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import Navbar from '@/components/layout/Navbar';

type UserType = 'recruiter' | 'jobseeker';

const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState<UserType>('recruiter');
  const [isLoading, setIsLoading] = useState(false);
  
  // Check URL parameters for login/register selection
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get('type');
    if (type === 'register') {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }, [location]);
  
  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      if (isLogin) {
        toast.success("Successfully logged in!");
      } else {
        toast.success("Account created successfully!");
      }
      // Navigate to dashboard after auth
      navigate('/dashboard');
    }, 1500);
  };
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-4 py-32 bg-secondary/10">
        <div className="w-full max-w-md">
          <Card className="border-secondary/40 animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                {isLogin ? 'Welcome back' : 'Create an account'}
              </CardTitle>
              <CardDescription className="text-center">
                {isLogin 
                  ? 'Enter your credentials to access your account' 
                  : 'Enter your information to create an account'}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Auth Tabs (Login/Register) */}
                <Tabs value={isLogin ? "login" : "register"} className="w-full mb-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger 
                      value="login" 
                      onClick={() => setIsLogin(true)}
                    >
                      Login
                    </TabsTrigger>
                    <TabsTrigger 
                      value="register" 
                      onClick={() => setIsLogin(false)}
                    >
                      Register
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
                
                {/* User Type Selection (only for registration) */}
                {!isLogin && (
                  <div className="space-y-2">
                    <Label>I am a</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        type="button"
                        variant={userType === 'recruiter' ? 'default' : 'outline'}
                        onClick={() => setUserType('recruiter')}
                        className="w-full justify-start"
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          width="20" 
                          height="20" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          className="mr-2"
                        >
                          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                          <circle cx="9" cy="7" r="4"></circle>
                          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        Recruiter
                      </Button>
                      <Button
                        type="button"
                        variant={userType === 'jobseeker' ? 'default' : 'outline'}
                        onClick={() => setUserType('jobseeker')}
                        className="w-full justify-start"
                      >
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          width="20" 
                          height="20" 
                          viewBox="0 0 24 24" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          className="mr-2"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        Job Seeker
                      </Button>
                    </div>
                  </div>
                )}
                
                {/* Email Field */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" required />
                </div>
                
                {/* Name Fields (only for registration) */}
                {!isLogin && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" required />
                    </div>
                  </div>
                )}
                
                {/* Password Field */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="password">Password</Label>
                    {isLogin && (
                      <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                        Forgot password?
                      </Link>
                    )}
                  </div>
                  <Input id="password" type="password" required />
                </div>
                
                {/* Confirm Password (only for registration) */}
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input id="confirmPassword" type="password" required />
                  </div>
                )}
                
                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full font-medium" 
                  disabled={isLoading}
                >
                  {isLoading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                </Button>
              </form>
            </CardContent>
            
            <CardFooter className="flex justify-center">
              <p className="text-sm text-muted-foreground">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-normal" 
                  onClick={() => setIsLogin(!isLogin)}
                >
                  {isLogin ? 'Create one' : 'Sign in'}
                </Button>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Auth;
