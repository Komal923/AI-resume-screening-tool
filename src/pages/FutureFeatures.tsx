
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Video, Bot, Mic, Database, Lock, Rocket, Zap, Settings, Network } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const FutureFeatures = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        {/* Hero section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/20">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              What's Next for Huzainya Resume Screening Tool?
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
              We are constantly innovating to enhance the hiring experience.
              Here's a glimpse of the exciting features in our development pipeline.
            </p>
          </div>
        </section>

        {/* Future features cards */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Video className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>AI-Powered Video Interviews</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Automated AI-driven interview analysis for recruiters</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Facial expression & voice tone assessment for better candidate insights</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Smart Chatbot Assistance</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>24/7 AI chatbot to help candidates with resume uploads and job searches</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Instant answers to recruiter queries on resume screening and filtering</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Mic className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Voice-Based Resume Search</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Recruiters can search for candidates using voice commands</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>AI-powered speech recognition for faster candidate shortlisting</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Database className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>ATS & Job Portal Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Seamless integration with popular Applicant Tracking Systems</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>One-click job posting to multiple job boards and portals</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Blockchain-Based Verification</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Secure blockchain verification of candidate credentials</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Prevent resume fraud with tamper-proof qualification records</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary/10 hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="bg-primary/10 p-3 rounded-full w-fit mb-3">
                    <Settings className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Advanced Customization</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Industry-specific screening criteria and templates</span>
                    </li>
                    <li className="flex items-start">
                      <div className="h-6 w-6 flex items-center justify-center mr-2">🔹</div>
                      <span>Custom assessment modules for specialized roles</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            {/* Bottom CTA section */}
            <div className="mt-16 text-center p-8 rounded-lg bg-secondary/30">
              <Rocket className="h-10 w-10 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">The Future of Recruitment Is Here</h2>
              <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
                We're continuously innovating to stay ahead of recruitment technology trends.
                Have a feature in mind that would improve your hiring process? Let us know!
              </p>
              <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium">
                Suggest a Feature
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FutureFeatures;
