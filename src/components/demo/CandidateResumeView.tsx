
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Phone, Calendar, Mail, Star, Award, Briefcase, GraduationCap } from 'lucide-react';
import { ParsedResume } from '@/types/job-match';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";

interface CandidateResumeViewProps {
  resume: ParsedResume;
  open: boolean;
  onClose: () => void;
  matchScore?: number;
}

const CandidateResumeView = ({ resume, open, onClose, matchScore = 0 }: CandidateResumeViewProps) => {
  if (!open) return null;
  
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">{resume.name}</DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon">
                <X className="h-4 w-4" />
              </Button>
            </DialogClose>
          </div>
          <DialogDescription>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="mr-1 h-4 w-4" />
                {resume.email}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="mr-1 h-4 w-4" />
                {resume.phone}
              </div>
              {matchScore > 0 && (
                <Badge variant="outline" className="ml-auto bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                  {matchScore}% Match
                </Badge>
              )}
            </div>
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Current Position */}
          {resume.experience && resume.experience.length > 0 && (
            <div className="flex items-start gap-2">
              <Briefcase className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <h3 className="font-medium">{resume.experience[0].title}</h3>
                <p className="text-sm text-muted-foreground">{resume.experience[0].company}</p>
              </div>
            </div>
          )}
          
          {/* Skills Section */}
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <Star className="mr-2 h-5 w-5 text-primary" />
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" className="py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          
          {/* Work Experience */}
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <Briefcase className="mr-2 h-5 w-5 text-primary" />
              Experience
            </h2>
            <div className="space-y-4">
              {resume.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4 py-1">
                  <div className="flex justify-between">
                    <h3 className="font-medium">{exp.title}</h3>
                    <span className="text-sm text-muted-foreground flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.company}</p>
                  <p className="text-sm mt-1">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div>
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <GraduationCap className="mr-2 h-5 w-5 text-primary" />
              Education
            </h2>
            <div className="space-y-3">
              {resume.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary/30 pl-4 py-1">
                  <h3 className="font-medium">{edu.degree}</h3>
                  <div className="flex justify-between">
                    <p className="text-sm text-muted-foreground">{edu.institution}</p>
                    <span className="text-sm text-muted-foreground">{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* AI Analysis */}
          <div className="bg-muted/30 rounded-lg p-4 border">
            <h2 className="text-md font-semibold mb-2 flex items-center">
              <Award className="mr-2 h-5 w-5 text-primary" />
              AI-Generated Insights
            </h2>
            <ul className="space-y-2 text-sm">
              <li>• Strong expertise in {resume.skills.slice(0, 3).join(", ")}</li>
              <li>• {resume.experience.length} years of relevant experience</li>
              <li>• Advanced degree from {resume.education[0]?.institution}</li>
              {matchScore > 0 && (
                <li>• {matchScore}% match for the specified role</li>
              )}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CandidateResumeView;
