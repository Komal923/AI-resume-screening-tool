
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MapPin, Building2, Info, Sparkles, ExternalLink } from 'lucide-react';
import { JobType } from '@/types/job-match';

interface JobListProps {
  jobs: JobType[];
}

const JobList = ({ jobs }: JobListProps) => {
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('matchScore');
  
  // Filter jobs based on search query
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.requirements.some(req => req.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  // Sort jobs based on selected criteria
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'matchScore') {
      return b.matchScore - a.matchScore;
    } else if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    } else if (sortBy === 'company') {
      return a.company.localeCompare(b.company);
    }
    return 0;
  });
  
  const toggleJobExpand = (jobId: string) => {
    setExpandedJobId(expandedJobId === jobId ? null : jobId);
  };
  
  // Handle job application
  const handleApply = (job: JobType) => {
    // In a real app, this would initiate a job application process
    alert(`Applied to: ${job.title} at ${job.company}`);
  };

  return (
    <div className="space-y-6">
      {/* Search and filter controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <Input 
            placeholder="Search jobs by title, company, or skills..." 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="w-full sm:w-48">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="matchScore">Best Match</SelectItem>
              <SelectItem value="title">Job Title</SelectItem>
              <SelectItem value="company">Company</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filteredJobs.length} jobs found matching your profile
      </p>
      
      {/* Job list */}
      {sortedJobs.length > 0 ? (
        <div className="space-y-4">
          {sortedJobs.map((job) => (
            <Card key={job.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  {/* Match score indicator */}
                  <div 
                    className={`px-4 py-6 flex flex-col items-center justify-center sm:w-24 text-white ${
                      job.matchScore >= 90 ? 'bg-green-500' :
                      job.matchScore >= 80 ? 'bg-blue-500' :
                      job.matchScore >= 70 ? 'bg-amber-500' :
                      'bg-gray-500'
                    }`}
                  >
                    <span className="text-2xl font-bold">{job.matchScore}%</span>
                    <span className="text-xs opacity-90">Match</span>
                  </div>
                  
                  {/* Job details */}
                  <div className="p-4 sm:p-6 flex-1">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 text-foreground/70">
                          <div className="flex items-center">
                            <Building2 size={16} className="mr-1" />
                            <span>{job.company}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPin size={16} className="mr-1" />
                            <span>{job.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => toggleJobExpand(job.id)}>
                          {expandedJobId === job.id ? "Less Info" : "More Info"}
                        </Button>
                        <Button size="sm" onClick={() => handleApply(job)}>
                          Apply Now
                        </Button>
                      </div>
                    </div>
                    
                    {/* Skills/requirements */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {job.requirements.map((skill, idx) => (
                        <Badge key={idx} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    
                    {/* Expanded job details */}
                    {expandedJobId === job.id && (
                      <div className="mt-4 pt-4 border-t border-border animate-fade-in">
                        <h4 className="font-medium flex items-center mb-2">
                          <Info size={16} className="mr-2 text-primary" />
                          Job Description
                        </h4>
                        <p className="text-foreground/80 mb-4">{job.description}</p>
                        
                        <h4 className="font-medium flex items-center mb-2">
                          <Sparkles size={16} className="mr-2 text-primary" />
                          Benefits
                        </h4>
                        <ul className="list-disc list-inside text-foreground/80 mb-4">
                          {job.benefits.map((benefit, idx) => (
                            <li key={idx}>{benefit}</li>
                          ))}
                        </ul>
                        
                        <Button variant="outline" size="sm" className="mt-2">
                          <ExternalLink size={16} className="mr-1" />
                          View Full Job Description
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-foreground/70">No job matches found. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
};

export default JobList;
