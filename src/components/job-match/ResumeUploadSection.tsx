
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload } from 'lucide-react';
import ResumeParser from '@/components/job-match/ResumeParser';
import ProcessingProgress from '@/components/job-match/ProcessingProgress';

interface ResumeUploadSectionProps {
  handleFileUpload: (file: File) => void;
  isProcessing: boolean;
  processingProgress: number;
  processingStep: string;
}

const ResumeUploadSection = ({
  handleFileUpload,
  isProcessing,
  processingProgress,
  processingStep
}: ResumeUploadSectionProps) => {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload Your Resume
        </CardTitle>
        <CardDescription>
          Upload your resume in PDF or DOCX format to get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResumeParser 
          onFileUpload={handleFileUpload} 
          isProcessing={isProcessing}
        />
        
        <ProcessingProgress
          isProcessing={isProcessing}
          processingProgress={processingProgress}
          processingStep={processingStep}
        />
      </CardContent>
    </Card>
  );
};

export default ResumeUploadSection;
