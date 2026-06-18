
import React from 'react';
import { Progress } from "@/components/ui/progress";

interface ProcessingProgressProps {
  isProcessing: boolean;
  processingProgress: number;
  processingStep: string;
}

const ProcessingProgress = ({ 
  isProcessing, 
  processingProgress, 
  processingStep 
}: ProcessingProgressProps) => {
  if (!isProcessing) return null;
  
  return (
    <div className="mt-6 space-y-3">
      <p className="mb-2 text-sm font-medium">
        {processingStep}
      </p>
      <Progress value={processingProgress} className="h-2" />
      <p className="text-xs text-muted-foreground">
        This may take a moment. Please don't refresh the page.
      </p>
    </div>
  );
};

export default ProcessingProgress;
