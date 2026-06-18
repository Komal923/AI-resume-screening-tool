
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Play, Upload, PieChart, BarChart, Video, Phone, Search, FileText, Users, ArrowRight } from 'lucide-react';
import { mockResumeData } from '@/data/mockResumes';
import { ParsedResume } from '@/types/job-match';
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResumeParser from "@/components/job-match/ResumeParser";
import ResumeAnalysis from "@/components/job-match/ResumeAnalysis";
import CandidateResumeView from "@/components/demo/CandidateResumeView";
import LiveDemoRequest from "@/components/demo/LiveDemoRequest";
import { parseResume } from '@/utils/resumeProcessing';

const Demo = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [showDashboard, setShowDashboard] = useState(false);
  const [selectedResume, setSelectedResume] = useState<ParsedResume | null>(null);
  const [showResumeView, setShowResumeView] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedResume, setParsedResume] = useState<ParsedResume | null>(null);
  const [showVideoDialog, setShowVideoDialog] = useState(false);
  const [showLiveDemo, setShowLiveDemo] = useState(false);

  // Progress through the interactive demo steps
  const nextStep = () => {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    } else {
      // Show dashboard preview on final step
      setShowDashboard(true);
    }
  };

  // Reset the demo
  const resetDemo = () => {
    setActiveStep(1);
    setShowDashboard(false);
  };

  // Handle file upload for the sample resume parser
  const handleFileUpload = async (file: File) => {
    setIsProcessing(true);
    try {
      // Use the resume processing utility to parse the resume
      const resume = await parseResume(file);
      setParsedResume(resume);
    } catch (error) {
      console.error("Error processing resume:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // View candidate resume details
  const viewCandidateResume = (resume: ParsedResume) => {
    setSelectedResume(resume);
    setShowResumeView(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero section */}
          <section className="max-w-4xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Experience AI Resume Screening in Action
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Try our interactive demo to see how Huzainya Resume Screening Tool 
              transforms your hiring process with AI-powered analysis.
            </p>
            
            {/* Demo options tabs */}
            <Tabs defaultValue="interactive" className="w-full max-w-3xl mx-auto">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="interactive">
                  <Play className="mr-2 h-4 w-4" />
                  Interactive Tour
                </TabsTrigger>
                <TabsTrigger value="upload">
                  <Upload className="mr-2 h-4 w-4" />
                  Sample Upload
                </TabsTrigger>
                <TabsTrigger value="candidates">
                  <Users className="mr-2 h-4 w-4" />
                  Top Candidates
                </TabsTrigger>
                <TabsTrigger value="video">
                  <Video className="mr-2 h-4 w-4" />
                  Video Demo
                </TabsTrigger>
                <TabsTrigger value="live-demo">
                  <Phone className="mr-2 h-4 w-4" />
                  Live Demo
                </TabsTrigger>
              </TabsList>
              
              {/* Interactive Walkthrough */}
              <TabsContent value="interactive" className="mt-6">
                <div className="bg-card border rounded-lg p-6">
                  {showDashboard ? (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-semibold">Recruiter Dashboard Preview</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-background rounded-md p-4 shadow-sm border flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Total Candidates</h4>
                            <p className="text-2xl font-bold">126</p>
                          </div>
                          <div className="bg-primary/10 p-3 rounded-full">
                            <BarChart className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                        <div className="bg-background rounded-md p-4 shadow-sm border flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Matched Today</h4>
                            <p className="text-2xl font-bold">28</p>
                          </div>
                          <div className="bg-green-100 p-3 rounded-full dark:bg-green-900/30">
                            <PieChart className="h-6 w-6 text-green-600 dark:text-green-500" />
                          </div>
                        </div>
                        <div className="bg-background rounded-md p-4 shadow-sm border flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">Match Rate</h4>
                            <p className="text-2xl font-bold">86%</p>
                          </div>
                          <div className="bg-blue-100 p-3 rounded-full dark:bg-blue-900/30">
                            <BarChart className="h-6 w-6 text-blue-600 dark:text-blue-500" />
                          </div>
                        </div>
                      </div>
                      
                      <div className="border rounded-lg overflow-hidden">
                        <div className="bg-muted p-4 border-b">
                          <h3 className="font-medium">Top Candidates</h3>
                        </div>
                        <div className="divide-y">
                          {mockResumeData.slice(0, 5).map((resume, index) => (
                            <div key={index} className="p-4 flex justify-between items-center">
                              <div>
                                <h4 className="font-medium">{resume.name}</h4>
                                <p className="text-sm text-muted-foreground">{resume.experience[0].title}</p>
                              </div>
                              <div className="flex items-center">
                                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-green-900/30 dark:text-green-300">
                                  {90 - index * 2}% Match
                                </span>
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="ml-2"
                                  onClick={() => viewCandidateResume(resume)}
                                >
                                  View Resume
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-center mt-8">
                        <Button onClick={resetDemo} variant="outline" className="mr-4">
                          Restart Demo
                        </Button>
                        <Link to="/auth?type=register">
                          <Button>Get Started</Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <div className="flex items-start">
                        <div className="bg-primary/10 flex items-center justify-center rounded-full h-10 w-10 flex-shrink-0 mr-4">
                          <span className="text-primary font-bold">{activeStep}</span>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold mb-2">
                            {activeStep === 1 && "Resume Upload & Analysis"}
                            {activeStep === 2 && "Skill Extraction & Matching"}
                            {activeStep === 3 && "Job Matching Algorithm"}
                            {activeStep === 4 && "Candidate Ranking"}
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            {activeStep === 1 && "Our AI processes your resume upload in seconds, analyzing formats like PDF, DOCX, and TXT. No manual data entry required."}
                            {activeStep === 2 && "Advanced NLP identifies technical skills, soft skills, experience levels, and education - even from non-standard resume formats."}
                            {activeStep === 3 && "Intelligent matching compares candidate skills and experience with job requirements to find the perfect fit."}
                            {activeStep === 4 && "Candidates are ranked by match percentage, with detailed breakdowns of why they're a good fit for your open positions."}
                          </p>
                          
                          {/* Demo visualization section */}
                          <div className="bg-muted/50 border rounded-lg p-6 my-6">
                            {activeStep === 1 && (
                              <div className="flex flex-col items-center justify-center h-64">
                                <Upload className="h-16 w-16 text-primary/50 mb-4" />
                                <p className="text-center text-muted-foreground">
                                  Resume uploads are analyzed instantly using AI
                                </p>
                                <div className="w-full max-w-xs bg-secondary h-2 rounded-full mt-6 overflow-hidden">
                                  <div className="bg-primary h-full w-3/4 animate-pulse"></div>
                                </div>
                              </div>
                            )}
                            
                            {activeStep === 2 && (
                              <div className="space-y-4 h-64 overflow-y-auto p-2">
                                <h4 className="font-medium">Extracted Skills:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {mockResumeData[0].skills.map((skill, i) => (
                                    <span key={i} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                                <h4 className="font-medium mt-4">Experience:</h4>
                                <div className="space-y-3">
                                  {mockResumeData[0].experience.map((exp, i) => (
                                    <div key={i} className="bg-background rounded p-3 border">
                                      <p className="font-medium">{exp.title}</p>
                                      <p className="text-sm text-muted-foreground">{exp.company} • {exp.duration}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {activeStep === 3 && (
                              <div className="h-64 flex items-center justify-center">
                                <div className="relative w-full max-w-md">
                                  <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-blue-100 p-4 rounded-lg dark:bg-blue-900/30 w-40 h-40 flex items-center justify-center">
                                    <div className="text-center">
                                      <p className="text-sm font-medium">Resume</p>
                                      <p className="text-xs text-muted-foreground">Skills, Experience, Education</p>
                                    </div>
                                  </div>
                                  <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-green-100 p-4 rounded-lg dark:bg-green-900/30 w-40 h-40 flex items-center justify-center">
                                    <div className="text-center">
                                      <p className="text-sm font-medium">Job Requirements</p>
                                      <p className="text-xs text-muted-foreground">Skills, Experience Level, Location</p>
                                    </div>
                                  </div>
                                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary/10 p-4 rounded-full w-20 h-20 flex items-center justify-center">
                                    <p className="text-primary font-bold">AI</p>
                                  </div>
                                  <svg className="w-full h-2" xmlns="http://www.w3.org/2000/svg">
                                    <line x1="0" y1="1" x2="100%" y2="1" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                                  </svg>
                                </div>
                              </div>
                            )}
                            
                            {activeStep === 4 && (
                              <div className="h-64 overflow-y-auto">
                                <h4 className="font-medium mb-2">Candidate Ranking:</h4>
                                <div className="space-y-3">
                                  {mockResumeData.slice(0, 4).map((resume, i) => (
                                    <div key={i} className="flex justify-between items-center p-3 bg-background rounded border">
                                      <div>
                                        <p className="font-medium">{resume.name}</p>
                                        <p className="text-sm text-muted-foreground">{resume.experience[0].title}</p>
                                      </div>
                                      <div className="flex items-center">
                                        <div className="w-32 bg-secondary h-2 rounded-full mr-3">
                                          <div 
                                            className="bg-primary h-full rounded-full" 
                                            style={{ width: `${94 - i * 6}%` }}
                                          ></div>
                                        </div>
                                        <span className="text-sm font-medium">{94 - i * 6}%</span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-end">
                        <Button onClick={nextStep}>
                          {activeStep < 4 ? "Next Step" : "View Dashboard"}
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              {/* Sample Resume Upload */}
              <TabsContent value="upload" className="mt-6">
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Upload a Sample Resume</h3>
                  <p className="text-muted-foreground mb-6">
                    Try uploading a sample resume to see how our AI analyzes and extracts key information.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <ResumeParser onFileUpload={handleFileUpload} isProcessing={isProcessing} />
                    </div>
                    
                    {parsedResume ? (
                      <div>
                        <ResumeAnalysis parsedResume={parsedResume} />
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-muted rounded-lg p-10 text-center h-full flex flex-col justify-center">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h4 className="font-medium mb-2">Resume Analysis Preview</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Upload a resume to see AI-powered analysis here
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-6">
                    <p className="text-sm text-muted-foreground">
                      Or try with a sample resume from our library:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={() => viewCandidateResume(mockResumeData[0])}
                      >
                        Full Stack Developer Sample
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={() => viewCandidateResume(mockResumeData[1])}
                      >
                        UX/UI Designer Sample
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={() => viewCandidateResume(mockResumeData[2])}
                      >
                        Backend Engineer Sample
                      </Button>
                      <Button 
                        variant="outline" 
                        className="justify-start"
                        onClick={() => viewCandidateResume(mockResumeData[4])}
                      >
                        Data Scientist Sample
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
              
              {/* Top Candidates View */}
              <TabsContent value="candidates" className="mt-6">
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Top Candidates</h3>
                  <p className="text-muted-foreground mb-6">
                    Browse through AI-ranked candidates for the "Senior Frontend Developer" position.
                  </p>
                  
                  <div className="flex mb-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <input 
                        type="text" 
                        placeholder="Search candidates..."
                        className="w-full pl-10 pr-4 py-2 border rounded-md bg-background"
                      />
                    </div>
                    <div className="ml-4">
                      <Button variant="outline">
                        Filters
                      </Button>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-12 bg-muted p-3 border-b text-sm font-medium">
                      <div className="col-span-4">Candidate</div>
                      <div className="col-span-3">Experience</div>
                      <div className="col-span-2">Skills Match</div>
                      <div className="col-span-2">Match Score</div>
                      <div className="col-span-1"></div>
                    </div>
                    
                    <div className="divide-y">
                      {mockResumeData.slice(0, 8).map((resume, index) => {
                        const matchScore = 95 - (index * 3);
                        const skillsMatch = Math.round(resume.skills.length * 0.7);
                        
                        return (
                          <div key={index} className="grid grid-cols-12 p-3 items-center hover:bg-muted/30 transition-colors">
                            <div className="col-span-4">
                              <p className="font-medium">{resume.name}</p>
                              <p className="text-sm text-muted-foreground">{resume.email}</p>
                            </div>
                            <div className="col-span-3">
                              <p className="text-sm">{resume.experience[0].title}</p>
                              <p className="text-xs text-muted-foreground">{resume.experience[0].company}</p>
                            </div>
                            <div className="col-span-2">
                              <div className="flex items-center">
                                <span className="text-sm">{skillsMatch}/{resume.skills.length}</span>
                              </div>
                            </div>
                            <div className="col-span-2">
                              <div className="flex items-center">
                                <div className="w-16 bg-secondary h-2 rounded-full mr-2">
                                  <div 
                                    className="bg-primary h-full rounded-full" 
                                    style={{ width: `${matchScore}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium">{matchScore}%</span>
                              </div>
                            </div>
                            <div className="col-span-1 text-right">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => viewCandidateResume(resume)}
                              >
                                View
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">Showing 8 of 126 candidates</p>
                    <Button variant="outline">
                      Load More
                    </Button>
                  </div>
                </div>
              </TabsContent>
              
              {/* Video Demo */}
              <TabsContent value="video" className="mt-6">
                <div className="bg-card border rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-4">Video Walkthrough</h3>
                  <p className="text-muted-foreground mb-6">
                    Watch our short video demo to see all the powerful features of Navbharat Resume Screening Tool.
                  </p>
                  
                  <div 
                    className="aspect-video bg-black/10 rounded-lg flex flex-col items-center justify-center border cursor-pointer hover:bg-black/5 transition-colors"
                    onClick={() => setShowVideoDialog(true)}
                  >
                    <div className="text-center p-6">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary/20 transition-colors">
                        <Play className="h-10 w-10 text-primary" />
                      </div>
                      <p className="font-medium">Watch Product Demo Video</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        3:45 minutes
                      </p>
                    </div>
                  </div>
                  
                  <div className="mt-8 border-t pt-6">
                    <h4 className="font-medium mb-4">Schedule a Live Video Call</h4>
                    <div className="bg-primary/5 border border-primary/10 rounded-lg p-4">
                      <div className="flex items-start">
                        <div className="bg-primary/10 p-3 rounded-full mr-4">
                          <Video className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h5 className="font-medium">Get a Personalized Demo</h5>
                          <p className="text-sm text-muted-foreground mb-4">
                            Schedule a one-on-one video call with one of our product specialists who can walk you through the platform and answer your questions.
                          </p>
                          <Button onClick={() => setShowLiveDemo(true)}>
                            Schedule Demo Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Video dialog */}
                  <Dialog open={showVideoDialog} onOpenChange={setShowVideoDialog}>
                    <DialogContent className="max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>Navbharat Resume Screening Tool Demo</DialogTitle>
                      </DialogHeader>
                      <div className="aspect-video bg-black rounded-md flex items-center justify-center">
                        <p className="text-white/70">
                          Video player would be embedded here
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </TabsContent>
              
              {/* Live Demo Request */}
              <TabsContent value="live-demo" className="mt-6">
                <LiveDemoRequest />
              </TabsContent>
            </Tabs>
          </section>
          
          {/* Demo Banner Advertisement */}
          <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg overflow-hidden mb-16">
            <div className="flex flex-col md:flex-row items-center">
              <div className="p-8 md:w-1/2">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Experience AI Resume Screening in Action!
                </h2>
                <p className="mb-6">
                  Our intelligent system analyzes resumes, extracts skills, and matches candidates to jobs with remarkable accuracy.
                </p>
                <Link to="/auth?type=register">
                  <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50">
                    Try Demo Now
                  </Button>
                </Link>
              </div>
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d" 
                  alt="AI Resume Screening Dashboard" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </section>
          
          {/* Benefits Section */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-2xl font-bold text-center mb-10">Why Try Our Demo?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                  </svg>
                </div>
                <h3 className="font-medium text-lg mb-2">Save Time</h3>
                <p className="text-muted-foreground">
                  See how our AI reduces resume screening time by up to 75%.
                </p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="font-medium text-lg mb-2">Find Better Matches</h3>
                <p className="text-muted-foreground">
                  Experience how AI objectively identifies the best candidates.
                </p>
              </div>
              <div className="bg-card border rounded-lg p-6 text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <h3 className="font-medium text-lg mb-2">Ease of Use</h3>
                <p className="text-muted-foreground">
                  Preview our intuitive interface designed for busy HR teams.
                </p>
              </div>
            </div>
          </section>
          
          {/* Call to Action */}
          <section className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Revolutionize Your Hiring?</h2>
            <p className="text-muted-foreground mb-8">
              After experiencing our demo, sign up for a free trial to apply this powerful AI technology to your actual recruitment needs.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/auth?type=register">
                <Button size="lg">
                  Sign Up Free
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline">
                  View Pricing
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>
      
      {/* Candidate Resume View Dialog */}
      {selectedResume && (
        <CandidateResumeView 
          resume={selectedResume}
          open={showResumeView}
          onClose={() => setShowResumeView(false)}
          matchScore={selectedResume ? (90 - mockResumeData.findIndex(r => r.name === selectedResume.name) * 3) : 0}
        />
      )}
      
      {/* Live Demo Dialog */}
      <Dialog open={showLiveDemo} onOpenChange={setShowLiveDemo}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Schedule a Live Demo</DialogTitle>
          </DialogHeader>
          <LiveDemoRequest />
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
};

export default Demo;
