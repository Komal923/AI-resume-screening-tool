
import React from 'react';
import { Button } from "@/components/ui/button";
import { BriefcaseBusiness } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from "sonner";
import JobList from '@/components/job-match/JobList';
import { JobType } from '@/types/job-match';

interface JobMatchesSectionProps {
  jobs: JobType[];
  onResetData: () => void;
}

const JobMatchesSection = ({ jobs, onResetData }: JobMatchesSectionProps) => {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <BriefcaseBusiness className="h-6 w-6 text-primary" />
        <h2 className="text-2xl font-bold">Job Matches</h2>
      </div>
      
      <p className="mb-6 text-foreground/70">
        Based on your resume, we've found these job opportunities that match your skills and experience.
      </p>
      
      <JobList jobs={jobs} />
      
      <div className="mt-8 text-center">
        <Button onClick={onResetData} variant="outline" className="mr-4">
          Upload Another Resume
        </Button>
        <Button onClick={() => navigate('/dashboard')}>
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default JobMatchesSection;
