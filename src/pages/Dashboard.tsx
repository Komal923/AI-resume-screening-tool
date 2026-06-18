
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Upload, Filter, User, LogOut, BarChart, Briefcase } from 'lucide-react';
import { toast } from "sonner";
import { mockResumeData } from '@/data/mockResumes';
import { ParsedResume } from '@/types/job-match';
import ResumeDetailsModal from '@/components/dashboard/ResumeDetailsModal';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("resumes");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResumes, setFilteredResumes] = useState<ParsedResume[]>(mockResumeData);
  const [selectedResume, setSelectedResume] = useState<ParsedResume | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  
  // Filter resumes based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredResumes(mockResumeData);
      return;
    }
    
    const query = searchQuery.toLowerCase();
    const filtered = mockResumeData.filter(resume => 
      resume.name.toLowerCase().includes(query) ||
      resume.skills.some(skill => skill.toLowerCase().includes(query)) ||
      resume.experience.some(exp => 
        exp.title.toLowerCase().includes(query) || 
        exp.company.toLowerCase().includes(query)
      )
    );
    
    setFilteredResumes(filtered);
  }, [searchQuery]);
  
  // Handle resume view
  const handleViewResume = (resume: ParsedResume) => {
    setSelectedResume(resume);
    setIsResumeModalOpen(true);
  };
  
  // Handle modal close
  const handleCloseResumeModal = () => {
    setIsResumeModalOpen(false);
  };
  
  // Handle logout
  const handleLogout = () => {
    // Show success toast
    toast.success("Successfully logged out!");
    // Navigate to home page
    navigate('/');
  };
  
  // Mock function for resume upload
  const handleResumeUpload = () => {
    toast.success("Resume uploaded successfully!");
  };
  
  // Calculate match score (mock implementation)
  const calculateMatchScore = (resume: ParsedResume): number => {
    // This is a simplified mock implementation
    // In a real app, this would compare skills against job requirements
    const skillScore = Math.min(resume.skills.length * 10, 60);
    const experienceScore = Math.min(resume.experience.length * 15, 30);
    const educationScore = Math.min(resume.education.length * 5, 10);
    
    return Math.min(skillScore + experienceScore + educationScore, 100);
  };
  
  return (
    <div className="min-h-screen bg-secondary/10">
      {/* Dashboard header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="h-16 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2 font-semibold text-lg">
              <span className="text-primary text-xl">Resume</span>
              <span className="text-foreground">Hub</span>
            </div>
            
            {/* Header actions */}
            <div className="flex items-center space-x-4">
              <Button size="sm" variant="ghost" onClick={handleLogout}>
                <LogOut size={18} className="mr-2" />
                Sign Out
              </Button>
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <User size={18} />
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4">
                <Tabs
                  value={activeTab}
                  onValueChange={setActiveTab}
                  orientation="vertical"
                  className="w-full"
                >
                  <TabsList className="flex flex-col h-auto space-y-1">
                    <TabsTrigger value="resumes" className="justify-start w-full">
                      <Search size={18} className="mr-2" />
                      Browse Resumes
                    </TabsTrigger>
                    <TabsTrigger value="upload" className="justify-start w-full">
                      <Upload size={18} className="mr-2" />
                      Upload Resume
                    </TabsTrigger>
                    <TabsTrigger value="analytics" className="justify-start w-full">
                      <BarChart size={18} className="mr-2" />
                      Analytics
                    </TabsTrigger>
                    <Button 
                      variant="ghost" 
                      className="justify-start w-full"
                      onClick={() => navigate('/job-match')}
                    >
                      <Briefcase size={18} className="mr-2" />
                      Job Matching
                    </Button>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
                    <Input 
                      placeholder="Search resumes by skills, job titles, or keywords..." 
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Content for "Browse Resumes" tab */}
            {activeTab === "resumes" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">
                  {searchQuery ? `Search Results (${filteredResumes.length})` : "Recommended Resumes"}
                </h2>
                
                {/* Resume list */}
                <div className="space-y-4">
                  {filteredResumes.length > 0 ? (
                    filteredResumes.map((resume, index) => {
                      const matchScore = calculateMatchScore(resume);
                      return (
                        <Card key={index} className="overflow-hidden hover:shadow-md transition-shadow">
                          <CardContent className="p-0">
                            <div className="flex flex-col sm:flex-row">
                              {/* Match score indicator */}
                              <div 
                                className={`px-4 py-6 flex flex-col items-center justify-center sm:w-24 text-white ${
                                  matchScore >= 90 ? 'bg-green-500' :
                                  matchScore >= 80 ? 'bg-blue-500' :
                                  'bg-amber-500'
                                }`}
                              >
                                <span className="text-2xl font-bold">{matchScore}%</span>
                                <span className="text-xs opacity-90">Match</span>
                              </div>
                              
                              {/* Resume details */}
                              <div className="p-4 sm:p-6 flex-1">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                                  <h3 className="text-lg font-semibold">{resume.name}</h3>
                                  <div className="mt-1 sm:mt-0">
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="mr-2"
                                      onClick={() => handleViewResume(resume)}
                                    >
                                      View
                                    </Button>
                                    <Button 
                                      size="sm"
                                      onClick={() => toast.info(`Contact information: ${resume.email} | ${resume.phone}`)}
                                    >
                                      Contact
                                    </Button>
                                  </div>
                                </div>
                                
                                <p className="text-muted-foreground mb-3">
                                  {resume.experience[0]?.title} • {resume.experience[0]?.duration}
                                </p>
                                
                                <div className="flex flex-wrap gap-2">
                                  {resume.skills.slice(0, 5).map((skill, idx) => (
                                    <Badge key={idx} variant="secondary">
                                      {skill}
                                    </Badge>
                                  ))}
                                  {resume.skills.length > 5 && (
                                    <Badge variant="outline">+{resume.skills.length - 5} more</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-foreground/70">No resumes found matching your search criteria.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Content for "Upload Resume" tab */}
            {activeTab === "upload" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Upload Resume</h2>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="border-2 border-dashed border-border rounded-lg p-10 text-center">
                      <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">Drag and drop your resume</h3>
                      <p className="text-muted-foreground mb-4">
                        Supported formats: PDF, DOCX, TXT (Max 5MB)
                      </p>
                      <Button onClick={handleResumeUpload}>
                        Upload Resume
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            
            {/* Content for "Analytics" tab */}
            {activeTab === "analytics" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Analytics</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Stat cards */}
                  {[
                    { label: "Total Resumes", value: "124", icon: "📄" },
                    { label: "Job Matches", value: "37", icon: "🔍" },
                    { label: "Avg. Match Score", value: "82%", icon: "📊" },
                  ].map((stat, idx) => (
                    <Card key={idx}>
                      <CardContent className="p-6">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-muted-foreground text-sm">{stat.label}</p>
                            <p className="text-3xl font-bold mt-1">{stat.value}</p>
                          </div>
                          <div className="text-2xl">{stat.icon}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Placeholder for charts */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-medium mb-4">Top Skills in Resume Database</h3>
                    <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center text-muted-foreground">
                      Charts will be displayed here
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Resume details modal */}
      <ResumeDetailsModal 
        resume={selectedResume}
        isOpen={isResumeModalOpen}
        onClose={handleCloseResumeModal}
      />
    </div>
  );
};

export default Dashboard;
