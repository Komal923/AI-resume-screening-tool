
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain } from 'lucide-react';
import { ParsedResume } from '@/types/job-match';

interface ResumeAnalysisProps {
  parsedResume: ParsedResume;
}

const ResumeAnalysis = ({ parsedResume }: ResumeAnalysisProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Resume Analysis
        </CardTitle>
        <CardDescription>
          Here's what our AI extracted from your resume
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium">{parsedResume.name}</h3>
            <p className="text-foreground/70">{parsedResume.email} • {parsedResume.phone}</p>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {parsedResume.skills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Experience</h4>
            <div className="space-y-3">
              {parsedResume.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <h5 className="font-medium">{exp.title}</h5>
                  <p className="text-sm text-foreground/70">{exp.company} • {exp.duration}</p>
                  <p className="text-sm mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-md font-medium mb-2">Education</h4>
            <div className="space-y-3">
              {parsedResume.education.map((edu, index) => (
                <div key={index}>
                  <h5 className="font-medium">{edu.degree}</h5>
                  <p className="text-sm text-foreground/70">{edu.institution} • {edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeAnalysis;
