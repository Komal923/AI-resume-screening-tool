
import React, { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, File, AlertCircle, Check } from 'lucide-react';
import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";

interface ResumeParserProps {
  onFileUpload: (file: File) => void;
  isProcessing: boolean;
}

const ResumeParser = ({ onFileUpload, isProcessing }: ResumeParserProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      validateAndSetFile(file);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      validateAndSetFile(file);
    }
  };
  
  const validateAndSetFile = (file: File) => {
    const validFileTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const isValidType = validFileTypes.includes(file.type);
    const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB max
    
    if (!isValidType) {
      toast.error("Please upload a PDF or DOCX file.");
      return;
    }
    
    if (!isValidSize) {
      toast.error("File size should be less than 5MB.");
      return;
    }
    
    setSelectedFile(file);
    toast.success(`File "${file.name}" selected successfully.`);
  };
  
  const handleFileUpload = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    setUploadProgress(0);
    
    try {
      // Simulate upload process with progress
      await simulateUploadProgress();
      
      // Call the parent component's handler
      onFileUpload(selectedFile);
      
      toast.success("Resume uploaded successfully!");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload resume. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };
  
  // Simulate upload progress - in a real app, this would be handled by tracking the actual upload
  const simulateUploadProgress = async () => {
    return new Promise<void>((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          resolve();
        }
      }, 200);
    });
  };

  return (
    <div>
      <div 
        className={`border-2 border-dashed rounded-lg p-8 transition-colors ${
          dragActive ? 'border-primary bg-primary/5' : 'border-border'
        }`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <div className="text-center py-4">
          <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium mb-2">Drag and drop your resume</h3>
          <p className="text-muted-foreground mb-6">
            Supported formats: PDF, DOCX (Max 5MB)
          </p>
          
          <Button 
            onClick={() => fileInputRef.current?.click()} 
            variant="outline"
            disabled={isProcessing || isUploading}
          >
            <File className="mr-2 h-4 w-4" />
            Browse Files
          </Button>
          
          <Input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx"
            onChange={handleFileChange}
            disabled={isProcessing || isUploading}
          />
        </div>
      </div>
      
      {selectedFile && (
        <div className="mt-4">
          <div className="flex items-center justify-between p-3 bg-secondary/40 rounded-lg">
            <div className="flex items-center">
              <File className="h-5 w-5 mr-2 text-primary" />
              <span className="font-medium truncate max-w-xs">
                {selectedFile.name}
              </span>
              <span className="ml-2 text-xs text-muted-foreground">
                ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
              </span>
            </div>
            
            <Button 
              onClick={handleFileUpload} 
              disabled={isProcessing || isUploading || !selectedFile}
            >
              {isUploading ? (
                <>Uploading...</>
              ) : isProcessing ? (
                <>Processing...</>
              ) : (
                <>Analyze Resume</>
              )}
            </Button>
          </div>
          
          {isUploading && (
            <div className="mt-3">
              <p className="text-sm mb-1 flex items-center">
                {uploadProgress < 100 ? (
                  <>Uploading resume... {uploadProgress}%</>
                ) : (
                  <><Check className="h-4 w-4 mr-1 text-green-500" /> Resume uploaded successfully</>
                )}
              </p>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}
          
          <div className="mt-3 text-sm flex items-center text-muted-foreground">
            <AlertCircle className="h-4 w-4 mr-1" />
            <span>
              Your resume will be processed securely. We don't share your data with third parties.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeParser;
