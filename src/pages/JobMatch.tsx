
import React, { useState, useEffect } from 'react';
import { toast } from "sonner";
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ParsedResume, JobType } from '@/types/job-match';
import ResumeUploadSection from '@/components/job-match/ResumeUploadSection';
import ResumeAnalysis from '@/components/job-match/ResumeAnalysis';
import JobMatchesSection from '@/components/job-match/JobMatchesSection';
import { parseResume, findMatchingJobs, simulateProcessingDelay } from '@/utils/resumeProcessing';

const JobMatch = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [parsedResume, setParsedResume] = useState<ParsedResume | null>(null);
  const [matchedJobs, setMatchedJobs] = useState<JobType[]>([]);
  const [processingStep, setProcessingStep] = useState<string>("");

  // Load saved resume data if exists
  useEffect(() => {
    const savedResumeData = localStorage.getItem('parsedResume');
    const savedJobMatches = localStorage.getItem('matchedJobs');
    
    if (savedResumeData) {
      setParsedResume(JSON.parse(savedResumeData));
    }
    
    if (savedJobMatches) {
      setMatchedJobs(JSON.parse(savedJobMatches));
    }
  }, []);

  // Handle file upload and processing
  const handleFileUpload = async (file: File) => {
    if (!file) return;
    
    setIsProcessing(true);
    setProcessingProgress(0);
    setProcessingStep("Initializing...");
    
    try {
      // Reset previous results
      setParsedResume(null);
      setMatchedJobs([]);
      
      // Process resume with steps
      await processResumeWithSteps(file);
      
      toast.success("Resume processed successfully!");
    } catch (error) {
      console.error("Error processing resume:", error);
      toast.error("Failed to process resume. Please try again.");
    } finally {
      setIsProcessing(false);
      setProcessingStep("");
    }
  };
  
  // Process resume with detailed steps
  const processResumeWithSteps = async (file: File) => {
    try {
      // Step 1: Extract text from the document
      setProcessingStep("Extracting text from document...");
      setProcessingProgress(10);
      await simulateProcessingDelay(1000);
      
      // Step 2: Analyze content
      setProcessingStep("Analyzing content...");
      setProcessingProgress(30);
      await simulateProcessingDelay(1000);
      
      // Step 3: Identify skills and experience
      setProcessingStep("Identifying skills and experience...");
      setProcessingProgress(50);
      await simulateProcessingDelay(1000);
      
      // Step 4: Parse resume data
      setProcessingStep("Parsing resume details...");
      setProcessingProgress(70);
      const parsedData = await parseResume(file);
      setParsedResume(parsedData);
      
      // Save parsed data to localStorage
      localStorage.setItem('parsedResume', JSON.stringify(parsedData));
      
      // Step 5: Find matching jobs
      setProcessingStep("Finding job matches...");
      setProcessingProgress(85);
      await simulateProcessingDelay(1000);
      
      const jobs = await findMatchingJobs(parsedData);
      setMatchedJobs(jobs);
      
      // Save job matches to localStorage
      localStorage.setItem('matchedJobs', JSON.stringify(jobs));
      
      // Complete
      setProcessingProgress(100);
      setProcessingStep("Processing complete!");
      await simulateProcessingDelay(500);
    } catch (error) {
      console.error("Error in resume processing:", error);
      throw error;
    }
  };

  // Handle clearing saved data
  const handleResetData = () => {
    localStorage.removeItem('parsedResume');
    localStorage.removeItem('matchedJobs');
    setParsedResume(null);
    setMatchedJobs([]);
    toast.success("Resume data cleared successfully.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-16 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              AI-Powered Job Matching
            </h1>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Upload your resume and our AI will analyze it to find the best job matches based on your skills and experience.
            </p>
          </div>
          
          {/* Resume upload section */}
          {!parsedResume && (
            <ResumeUploadSection
              handleFileUpload={handleFileUpload}
              isProcessing={isProcessing}
              processingProgress={processingProgress}
              processingStep={processingStep}
            />
          )}
          
          {/* Resume parsing results */}
          {parsedResume && (
            <div className="space-y-8">
              {/* Parsed resume section */}
              <ResumeAnalysis parsedResume={parsedResume} />
              
              {/* Job matches section */}
              <JobMatchesSection 
                jobs={matchedJobs} 
                onResetData={handleResetData} 
              />
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default JobMatch;
