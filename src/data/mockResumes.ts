import { ParsedResume } from "@/types/job-match";

export const mockResumeData: ParsedResume[] = [
  {
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "(555) 123-4567",
    skills: ["React", "TypeScript", "Node.js", "Redux", "AWS", "REST API"],
    experience: [
      {
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        duration: "2020 - Present",
        description: "Led development of multiple React-based web applications, implemented CI/CD pipelines, and mentored junior developers."
      },
      {
        title: "Frontend Developer",
        company: "Digital Solutions LLC",
        duration: "2018 - 2020",
        description: "Developed responsive web applications using React, implemented new features and maintained existing codebase."
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Computer Science",
        institution: "University of Technology",
        year: "2018"
      }
    ]
  },
  {
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    phone: "(555) 987-6543",
    skills: ["Figma", "User Research", "UI Design", "Sketch", "Adobe XD", "Prototyping"],
    experience: [
      {
        title: "UX/UI Designer",
        company: "Creative Designs Co.",
        duration: "2019 - Present",
        description: "Created user-centered designs for web and mobile applications, conducted user research and usability testing."
      },
      {
        title: "UI Designer",
        company: "ArtTech Studio",
        duration: "2016 - 2019",
        description: "Designed user interfaces for websites and applications, created wireframes and prototypes."
      }
    ],
    education: [
      {
        degree: "Master of Fine Arts in Design",
        institution: "Design Institute",
        year: "2016"
      },
      {
        degree: "Bachelor of Arts in Graphic Design",
        institution: "Art University",
        year: "2014"
      }
    ]
  },
  {
    name: "Michael Chen",
    email: "mchen@example.com",
    phone: "(555) 456-7890",
    skills: ["Python", "Django", "AWS", "PostgreSQL", "Docker", "Kubernetes"],
    experience: [
      {
        title: "Backend Engineer",
        company: "Cloud Systems Inc.",
        duration: "2017 - Present",
        description: "Designed and implemented scalable backend services, managed cloud infrastructure, and optimized database performance."
      },
      {
        title: "Software Developer",
        company: "DataTech Solutions",
        duration: "2015 - 2017",
        description: "Developed backend services using Python and Django, implemented RESTful APIs."
      }
    ],
    education: [
      {
        degree: "Master of Science in Computer Engineering",
        institution: "Tech University",
        year: "2015"
      }
    ]
  },
  {
    name: "Emily Rodriguez",
    email: "emily.r@example.com",
    phone: "(555) 234-5678",
    skills: ["Agile", "Roadmapping", "Analytics", "Project Management", "JIRA", "Scrum"],
    experience: [
      {
        title: "Product Manager",
        company: "Innovation Products",
        duration: "2018 - Present",
        description: "Led product development from conception to launch, managed cross-functional teams, and defined product strategy."
      },
      {
        title: "Associate Product Manager",
        company: "Tech Solutions Group",
        duration: "2016 - 2018",
        description: "Assisted in product planning and execution, gathered user feedback, and worked with engineering teams."
      }
    ],
    education: [
      {
        degree: "MBA in Product Management",
        institution: "Business School of Management",
        year: "2016"
      }
    ]
  },
  {
    name: "David Kim",
    email: "dkim@example.com",
    phone: "(555) 876-5432",
    skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Data Visualization", "Statistical Analysis"],
    experience: [
      {
        title: "Data Scientist",
        company: "Analytics Insights Co.",
        duration: "2019 - Present",
        description: "Developed machine learning models for predictive analytics, performed data cleaning and feature engineering."
      },
      {
        title: "Data Analyst",
        company: "Information Systems LLC",
        duration: "2017 - 2019",
        description: "Analyzed large datasets to identify trends, created data visualizations, and generated reports."
      }
    ],
    education: [
      {
        degree: "Ph.D. in Statistics",
        institution: "University of Data Science",
        year: "2017"
      }
    ]
  },
  {
    name: "Jennifer Lee",
    email: "jennifer.lee@example.com",
    phone: "(555) 345-6789",
    skills: ["JavaScript", "React Native", "Mobile Development", "iOS", "Android", "Firebase"],
    experience: [
      {
        title: "Mobile Developer",
        company: "App Innovations",
        duration: "2018 - Present",
        description: "Developed cross-platform mobile applications using React Native, implemented new features and fixed bugs."
      },
      {
        title: "Frontend Developer",
        company: "Web Solutions Inc.",
        duration: "2016 - 2018",
        description: "Created responsive web applications, worked with RESTful APIs, and implemented UI components."
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Software Engineering",
        institution: "Engineering University",
        year: "2016"
      }
    ]
  },
  {
    name: "Robert Taylor",
    email: "robert.t@example.com",
    phone: "(555) 789-0123",
    skills: ["Java", "Spring Boot", "Microservices", "Kafka", "MongoDB", "Jenkins"],
    experience: [
      {
        title: "Senior Backend Developer",
        company: "Enterprise Systems",
        duration: "2017 - Present",
        description: "Designed and implemented microservices architecture, optimized application performance, and led code reviews."
      },
      {
        title: "Java Developer",
        company: "Software Solutions Corp.",
        duration: "2014 - 2017",
        description: "Developed enterprise applications using Java and Spring, implemented REST APIs."
      }
    ],
    education: [
      {
        degree: "Master of Computer Science",
        institution: "Technical University",
        year: "2014"
      }
    ]
  },
  {
    name: "Alex Wilson",
    email: "alex.wilson@example.com",
    phone: "(555) 234-5678",
    skills: ["Python", "Django", "Flask", "NumPy", "Pandas", "Machine Learning", "SQL", "Git"],
    experience: [
      {
        title: "Python Developer",
        company: "Data Solutions Inc.",
        duration: "2019 - Present",
        description: "Developed and maintained Python applications for data processing and analysis. Created RESTful APIs using Django and Flask."
      },
      {
        title: "Junior Python Developer",
        company: "Tech Innovations",
        duration: "2017 - 2019",
        description: "Built Python scripts for automation, developed web applications using Django framework."
      }
    ],
    education: [
      {
        degree: "Bachelor of Computer Science",
        institution: "State University",
        year: "2017"
      }
    ]
  },
  {
    name: "Priya Sharma",
    email: "priya.s@example.com",
    phone: "(555) 345-6789",
    skills: ["Java", "Spring Boot", "Hibernate", "Maven", "SQL", "JUnit", "REST APIs", "Microservices"],
    experience: [
      {
        title: "Java Developer",
        company: "Enterprise Solutions Ltd.",
        duration: "2018 - Present",
        description: "Designed and implemented Java-based microservices, integrated with databases and third-party APIs, performed code reviews."
      },
      {
        title: "Junior Java Developer",
        company: "Software Experts",
        duration: "2016 - 2018",
        description: "Developed Java applications, fixed bugs, and implemented new features in existing systems."
      }
    ],
    education: [
      {
        degree: "Master of Computer Applications",
        institution: "Technical University",
        year: "2016"
      }
    ]
  },
  {
    name: "Carlos Mendez",
    email: "carlos.m@example.com",
    phone: "(555) 456-7890",
    skills: ["Network Security", "Cisco", "Firewalls", "VPNs", "Linux", "Windows Server", "TCP/IP", "CCNA"],
    experience: [
      {
        title: "Network Engineer",
        company: "Global Networks Inc.",
        duration: "2017 - Present",
        description: "Managed and maintained network infrastructure, implemented security protocols, troubleshot network issues."
      },
      {
        title: "Network Administrator",
        company: "IT Solutions Group",
        duration: "2015 - 2017",
        description: "Configured and maintained network equipment, implemented security measures, provided technical support."
      }
    ],
    education: [
      {
        degree: "Bachelor of Science in Network Engineering",
        institution: "Technical Institute",
        year: "2015"
      }
    ]
  },
  {
    name: "Emma Brown",
    email: "emma.brown@example.com",
    phone: "(555) 567-8901",
    skills: ["HTML", "CSS", "JavaScript", "React", "Vue.js", "Responsive Design", "SASS", "Webpack"],
    experience: [
      {
        title: "Web Developer",
        company: "Creative Web Solutions",
        duration: "2018 - Present",
        description: "Developed responsive websites and web applications, collaborated with designers, implemented front-end solutions."
      },
      {
        title: "Junior Web Developer",
        company: "Digital Creations",
        duration: "2016 - 2018",
        description: "Created websites using HTML, CSS, and JavaScript, maintained existing web applications."
      }
    ],
    education: [
      {
        degree: "Bachelor of Web Development",
        institution: "Digital Arts College",
        year: "2016"
      }
    ]
  },
  {
    name: "Omar Hassan",
    email: "omar.h@example.com",
    phone: "(555) 678-9012",
    skills: ["C#", ".NET Core", "ASP.NET", "Entity Framework", "SQL Server", "Azure", "RESTful APIs", "WPF"],
    experience: [
      {
        title: ".NET Developer",
        company: "Enterprise Systems Corp.",
        duration: "2019 - Present",
        description: "Developed and maintained .NET applications, implemented new features, optimized application performance."
      },
      {
        title: "Software Developer",
        company: "Solutions Limited",
        duration: "2017 - 2019",
        description: "Built applications using C# and .NET framework, collaborated with the team on various projects."
      }
    ],
    education: [
      {
        degree: "Master of Software Engineering",
        institution: "Tech University",
        year: "2017"
      }
    ]
  }
];
