
// User types
export type UserRole = 'recruiter' | 'jobseeker' | 'admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  createdAt: Date;
}

// Resume types
export interface Resume {
  id: string;
  userId: string;
  name: string;
  position: string;
  experience: string;
  skills: string[];
  education: Education[];
  workExperience: WorkExperience[];
  matchScore?: number;
  filePath: string;
  fileType: 'pdf' | 'docx' | 'txt';
  parsedContent?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
}

export interface WorkExperience {
  company: string;
  position: string;
  description: string;
  startDate: Date;
  endDate?: Date;
  current?: boolean;
}

// Job types
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Match types
export interface Match {
  id: string;
  resumeId: string;
  jobId: string;
  score: number;
  createdAt: Date;
}
