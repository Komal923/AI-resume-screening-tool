
import { ParsedResume, JobType } from '@/types/job-match';

// Simulate processing delay
export const simulateProcessingDelay = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Parse resume (in a real app, this would call a backend API)
export const parseResume = async (file: File): Promise<ParsedResume> => {
  // Simulate API call to extract text and parse resume
  await simulateProcessingDelay(1500);
  
  // Read file metadata for display
  const fileName = file.name;
  const fileType = file.type;
  
  // For demo purposes, generate a realistic parsed resume based on the file name
  // In a real app, this would be the result of ML processing
  const nameParts = fileName.split('.');
  const possibleName = nameParts[0].replace(/[_-]/g, ' ');
  const properName = possibleName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
  
  const possibleSkills = [
    "JavaScript", "React", "TypeScript", "Node.js", "Python", "Java", 
    "HTML/CSS", "SQL", "MongoDB", "Express", "AWS", "Docker", "Git",
    "Machine Learning", "Data Analysis", "Communication", "Problem Solving",
    "Project Management", "Agile", "Team Leadership"
  ];
  
  // Select random skills based on file hash
  const fileHash = fileName.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const skills = possibleSkills
    .sort(() => (fileHash % 3) - 1)
    .slice(0, 5 + (fileHash % 7));
  
  return {
    name: properName,
    email: `${properName.toLowerCase().replace(/\s/g, '.')}@example.com`,
    phone: `+1 (${100 + (fileHash % 900)}) ${200 + (fileHash % 700)}-${1000 + (fileHash % 9000)}`,
    skills: skills,
    experience: [
      {
        title: "Senior Developer",
        company: "Tech Innovations Inc.",
        duration: `${1 + (fileHash % 4)} years`,
        description: "Led development of enterprise applications using modern frameworks and technologies."
      },
      {
        title: "Software Engineer",
        company: "Digital Solutions LLC",
        duration: `${1 + (fileHash % 3)} years`,
        description: "Developed and maintained web applications and services."
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of Technology",
        year: `${2010 + (fileHash % 12)}`
      }
    ]
  };
};

// Find matching jobs based on parsed resume
export const findMatchingJobs = async (resumeData: ParsedResume): Promise<JobType[]> => {
  // In a real app, this would call a backend API to match with actual job listings
  await simulateProcessingDelay(1000);
  
  // Create job matches based on the skills found in the resume
  const jobs: JobType[] = [];
  const skillsSet = new Set(resumeData.skills.map(s => s.toLowerCase()));
  
  const possibleJobTitles = [
    "Senior Frontend Developer", "Full Stack Engineer", "Software Developer",
    "React Developer", "JavaScript Engineer", "Backend Developer",
    "DevOps Engineer", "ML Engineer", "Data Scientist", "Technical Lead"
  ];
  
  const possibleCompanies = [
    "TechCorp", "InnovateSoft", "Digital Dynamics", "CodeCrafters",
    "ByteWave", "Quantum Solutions", "NextGen Technologies", "DataMinds",
    "Cloud Systems", "AI Innovations"
  ];
  
  const possibleLocations = [
    "San Francisco, CA", "New York, NY", "Austin, TX", "Seattle, WA",
    "Boston, MA", "Chicago, IL", "Denver, CO", "Los Angeles, CA",
    "Atlanta, GA", "Portland, OR"
  ];
  
  const possibleWorkTypes = [
    "Remote", "Hybrid", "On-site", "Flexible"
  ];
  
  const possibleRequirements = [
    "JavaScript", "TypeScript", "React", "Angular", "Vue.js", "Node.js",
    "Express", "MongoDB", "PostgreSQL", "AWS", "Docker", "Kubernetes",
    "CI/CD", "Git", "Python", "Java", "C#", "Ruby", "Go", "Swift",
    "HTML/CSS", "RESTful APIs", "GraphQL", "Microservices"
  ];
  
  const possibleBenefits = [
    "Competitive salary", "Health insurance", "Dental and vision coverage",
    "401(k) matching", "Unlimited PTO", "Remote work options", "Flexible hours",
    "Professional development stipend", "Home office stipend", "Gym membership",
    "Stock options", "Performance bonuses", "Paid parental leave"
  ];
  
  // Generate 4-6 job matches
  const jobCount = 4 + (resumeData.name.length % 3);
  
  for (let i = 0; i < jobCount; i++) {
    // Calculate match score based on skills overlap
    const jobRequirements = possibleRequirements
      .sort(() => 0.5 - Math.random())
      .slice(0, 5 + i);
    
    const matchingSkillsCount = jobRequirements.filter(
      req => skillsSet.has(req.toLowerCase())
    ).length;
    
    const matchScore = Math.round(
      60 + (matchingSkillsCount / jobRequirements.length) * 40
    );
    
    jobs.push({
      id: `job-${i + 1}`,
      title: possibleJobTitles[i % possibleJobTitles.length],
      company: possibleCompanies[i % possibleCompanies.length],
      location: `${possibleLocations[i % possibleLocations.length]} (${possibleWorkTypes[i % possibleWorkTypes.length]})`,
      matchScore: matchScore,
      description: `We're looking for an experienced ${possibleJobTitles[i % possibleJobTitles.length].toLowerCase()} to join our team and help build innovative solutions for our clients.`,
      requirements: jobRequirements,
      benefits: possibleBenefits
        .sort(() => 0.5 - Math.random())
        .slice(0, 4)
    });
  }
  
  // Sort by match score
  return jobs.sort((a, b) => b.matchScore - a.matchScore);
};
