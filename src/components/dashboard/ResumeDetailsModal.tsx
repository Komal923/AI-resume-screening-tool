
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ParsedResume } from "@/types/job-match";
import { CalendarDays, Briefcase, GraduationCap, Mail, Phone, Star, Info, DollarSign } from "lucide-react";

interface ResumeDetailsModalProps {
  resume: ParsedResume | null;
  isOpen: boolean;
  onClose: () => void;
}

const ResumeDetailsModal = ({ resume, isOpen, onClose }: ResumeDetailsModalProps) => {
  if (!resume) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{resume.name}</DialogTitle>
          <DialogDescription className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
            <span className="flex items-center"><Mail className="mr-1 h-4 w-4" /> {resume.email}</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center"><Phone className="mr-1 h-4 w-4" /> {resume.phone}</span>
          </DialogDescription>
        </DialogHeader>

        {/* Skills section */}
        <div className="space-y-2">
          <h3 className="font-semibold text-md">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {resume.skills.map((skill, idx) => (
              <Badge key={idx} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        <Separator />

        {/* Features section */}
        <div className="space-y-2">
          <h3 className="font-semibold text-md flex items-center">
            <Star className="h-4 w-4 mr-2 text-yellow-500" />
            Key Features
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {resume.skills.slice(0, 4).map((skill, idx) => (
              <div key={idx} className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mr-2 mt-0.5">
                  <span className="text-xs font-medium text-primary">{idx + 1}</span>
                </div>
                <div>
                  <p className="font-medium text-sm">{skill}</p>
                  <p className="text-xs text-muted-foreground">
                    {idx % 2 === 0 ? "Advanced proficiency" : "Intermediate proficiency"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Experience section */}
        <div className="space-y-4">
          <h3 className="font-semibold text-md">Experience</h3>
          {resume.experience.map((exp, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex justify-between items-start">
                <h4 className="font-medium">{exp.title}</h4>
                <span className="text-xs flex items-center text-muted-foreground">
                  <CalendarDays className="h-3 w-3 mr-1" />
                  {exp.duration}
                </span>
              </div>
              <div className="flex items-center text-muted-foreground text-sm">
                <Briefcase className="h-3 w-3 mr-1" />
                {exp.company}
              </div>
              <p className="text-sm mt-1">{exp.description}</p>
              {idx < resume.experience.length - 1 && <Separator className="my-2" />}
            </div>
          ))}
        </div>

        <Separator />

        {/* About section */}
        <div className="space-y-2">
          <h3 className="font-semibold text-md flex items-center">
            <Info className="h-4 w-4 mr-2 text-blue-500" />
            About
          </h3>
          <p className="text-sm">
            {resume.name} is a {resume.experience[0]?.title.toLowerCase()} with {resume.experience.length} 
            {resume.experience.length === 1 ? " role" : " roles"} of professional experience. 
            Specializing in {resume.skills.slice(0, 3).join(", ")}, they have worked with 
            {resume.experience.map(exp => exp.company).join(", ")}. 
            {resume.education.length > 0 ? ` Graduated from ${resume.education[0].institution} with a ${resume.education[0].degree}.` : ""}
          </p>
        </div>

        <Separator />

        {/* Education section */}
        <div className="space-y-4">
          <h3 className="font-semibold text-md">Education</h3>
          {resume.education.map((edu, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="font-medium">{edu.degree}</h4>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span className="flex items-center">
                  <GraduationCap className="h-3 w-3 mr-1" />
                  {edu.institution}
                </span>
                <span>{edu.year}</span>
              </div>
              {idx < resume.education.length - 1 && <Separator className="my-2" />}
            </div>
          ))}
        </div>

        <Separator />

        {/* Pricing section */}
        <div className="space-y-2">
          <h3 className="font-semibold text-md flex items-center">
            <DollarSign className="h-4 w-4 mr-2 text-green-500" />
            Expected Compensation
          </h3>
          <div className="bg-secondary/20 rounded-lg p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Base Salary</p>
                <p className="font-medium">${70 + (resume.experience.length * 10)}k - ${90 + (resume.experience.length * 10)}k</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Contract Rate</p>
                <p className="font-medium">${50 + (resume.experience.length * 5)}/hr</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Availability</p>
                <p className="font-medium">
                  {resume.experience[0].duration.includes("Present") ? "2-4 weeks" : "Immediate"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={onClose} className="mr-2">Close</Button>
          <Button>Contact Candidate</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ResumeDetailsModal;
