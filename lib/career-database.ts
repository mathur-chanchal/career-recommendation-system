// Comprehensive Career Database for ML Recommendation System

export interface Career {
  id: string
  title: string
  category: string
  requiredSkills: string[]
  preferredSkills: string[]
  salaryRange: "entry" | "mid" | "senior" | "executive"
  workEnvironments: string[]
  interests: string[]
  experienceLevel: string[]
  education: string[]
  growthPotential: number
  description: string
  responsibilities: string[]
  industryDemand: number
  remoteCompatibility: number
  learningCurve: number
  jobSecurity: number
}

export const CAREER_DATABASE: Career[] = [
  {
    id: "frontend-dev",
    title: "Frontend Developer",
    category: "Software Development",
    requiredSkills: ["JavaScript", "React", "HTML/CSS", "UI/UX Design"],
    preferredSkills: ["Node.js", "TypeScript", "Figma", "Vue.js", "Angular"],
    salaryRange: "mid",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "Web Development", "Design"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters", "self-taught"],
    growthPotential: 8.5,
    description: "Create user-facing web applications and interfaces using modern frameworks",
    responsibilities: [
      "Develop responsive web applications",
      "Collaborate with designers and backend developers",
      "Optimize applications for performance",
      "Implement user interface components",
    ],
    industryDemand: 9.0,
    remoteCompatibility: 9.5,
    learningCurve: 6.0,
    jobSecurity: 8.0,
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    category: "Data & Analytics",
    requiredSkills: ["Python", "Machine Learning", "Statistics", "Data Analysis"],
    preferredSkills: ["R", "SQL", "Pandas", "Tableau", "TensorFlow", "PyTorch"],
    salaryRange: "senior",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "Artificial Intelligence", "Analytics", "Research"],
    experienceLevel: ["mid", "senior"],
    education: ["bachelors", "masters", "phd"],
    growthPotential: 9.2,
    description: "Extract insights from data using statistical methods and machine learning",
    responsibilities: [
      "Analyze large datasets to identify patterns",
      "Build predictive models and algorithms",
      "Create data visualizations and reports",
      "Collaborate with stakeholders on data strategy",
    ],
    industryDemand: 9.5,
    remoteCompatibility: 8.5,
    learningCurve: 8.5,
    jobSecurity: 9.0,
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    category: "Design",
    requiredSkills: ["UI/UX Design", "Figma", "Prototyping", "User Research"],
    preferredSkills: ["Adobe Creative Suite", "JavaScript", "Psychology", "Sketch", "InVision"],
    salaryRange: "mid",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Design", "Technology", "Psychology", "User Experience"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 8.0,
    description: "Design user experiences and interfaces for digital products",
    responsibilities: [
      "Conduct user research and usability testing",
      "Create wireframes and interactive prototypes",
      "Design user interfaces and experiences",
      "Collaborate with development teams",
    ],
    industryDemand: 8.5,
    remoteCompatibility: 8.0,
    learningCurve: 7.0,
    jobSecurity: 7.5,
  },
  {
    id: "fullstack-dev",
    title: "Full Stack Developer",
    category: "Software Development",
    requiredSkills: ["JavaScript", "Node.js", "React", "Database Management"],
    preferredSkills: ["Python", "SQL", "DevOps", "Cloud Computing", "Docker", "MongoDB"],
    salaryRange: "senior",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "Web Development", "Problem Solving", "Architecture"],
    experienceLevel: ["mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 9.0,
    description: "Develop both frontend and backend components of web applications",
    responsibilities: [
      "Build end-to-end web applications",
      "Design and implement APIs",
      "Manage databases and server infrastructure",
      "Ensure application security and performance",
    ],
    industryDemand: 9.2,
    remoteCompatibility: 9.0,
    learningCurve: 8.0,
    jobSecurity: 8.5,
  },
  {
    id: "ml-engineer",
    title: "Machine Learning Engineer",
    category: "AI & ML",
    requiredSkills: ["Python", "Machine Learning", "Statistics", "Deep Learning"],
    preferredSkills: ["TensorFlow", "PyTorch", "Cloud Computing", "MLOps", "Kubernetes", "Docker"],
    salaryRange: "executive",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Artificial Intelligence", "Technology", "Research", "Innovation"],
    experienceLevel: ["mid", "senior"],
    education: ["masters", "phd"],
    growthPotential: 9.5,
    description: "Build and deploy machine learning models in production environments",
    responsibilities: [
      "Develop and train ML models",
      "Deploy models to production systems",
      "Monitor and maintain ML pipelines",
      "Collaborate with data scientists and engineers",
    ],
    industryDemand: 9.8,
    remoteCompatibility: 8.5,
    learningCurve: 9.0,
    jobSecurity: 9.2,
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "Management",
    requiredSkills: ["Business Analysis", "Project Management", "Communication", "Strategy"],
    preferredSkills: ["Data Analysis", "UI/UX Design", "Market Research", "Agile", "SQL"],
    salaryRange: "senior",
    workEnvironments: ["hybrid", "office"],
    interests: ["Technology", "Business", "Strategy", "Innovation"],
    experienceLevel: ["mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 8.7,
    description: "Guide product development from conception to launch",
    responsibilities: [
      "Define product strategy and roadmap",
      "Gather and prioritize requirements",
      "Coordinate cross-functional teams",
      "Analyze market trends and user feedback",
    ],
    industryDemand: 8.8,
    remoteCompatibility: 7.5,
    learningCurve: 7.5,
    jobSecurity: 8.2,
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    category: "Infrastructure",
    requiredSkills: ["Cloud Computing", "Docker", "CI/CD", "Linux"],
    preferredSkills: ["Kubernetes", "Python", "Monitoring", "Security", "Terraform", "AWS"],
    salaryRange: "senior",
    workEnvironments: ["remote", "hybrid"],
    interests: ["Technology", "Automation", "Infrastructure", "Efficiency"],
    experienceLevel: ["mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 8.8,
    description: "Manage deployment pipelines and infrastructure automation",
    responsibilities: [
      "Design and maintain CI/CD pipelines",
      "Manage cloud infrastructure",
      "Implement monitoring and logging",
      "Ensure system reliability and scalability",
    ],
    industryDemand: 9.0,
    remoteCompatibility: 9.2,
    learningCurve: 8.2,
    jobSecurity: 8.8,
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Security",
    requiredSkills: ["Network Security", "Risk Assessment", "Incident Response", "Security Tools"],
    preferredSkills: ["Python", "Penetration Testing", "Compliance", "Forensics", "SIEM"],
    salaryRange: "senior",
    workEnvironments: ["office", "hybrid"],
    interests: ["Cybersecurity", "Technology", "Problem Solving", "Investigation"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 9.1,
    description: "Protect organizations from cyber threats and vulnerabilities",
    responsibilities: [
      "Monitor security systems and networks",
      "Investigate security incidents",
      "Implement security policies and procedures",
      "Conduct vulnerability assessments",
    ],
    industryDemand: 9.5,
    remoteCompatibility: 7.0,
    learningCurve: 8.0,
    jobSecurity: 9.5,
  },
  {
    id: "mobile-developer",
    title: "Mobile Developer",
    category: "Software Development",
    requiredSkills: ["Mobile Development", "React Native", "Swift", "Kotlin"],
    preferredSkills: ["Flutter", "JavaScript", "UI/UX Design", "API Integration"],
    salaryRange: "mid",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "Mobile Apps", "User Experience", "Innovation"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 8.3,
    description: "Develop mobile applications for iOS and Android platforms",
    responsibilities: [
      "Build native and cross-platform mobile apps",
      "Optimize app performance and user experience",
      "Integrate with backend services and APIs",
      "Publish apps to app stores",
    ],
    industryDemand: 8.7,
    remoteCompatibility: 8.8,
    learningCurve: 7.5,
    jobSecurity: 8.0,
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    category: "Software Development",
    requiredSkills: ["Server-side Programming", "Database Management", "API Development", "System Architecture"],
    preferredSkills: ["Python", "Java", "Node.js", "Cloud Computing", "Microservices"],
    salaryRange: "mid",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "System Architecture", "Problem Solving", "Performance"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 8.6,
    description: "Build server-side logic and infrastructure for web applications",
    responsibilities: [
      "Develop server-side applications and APIs",
      "Design and optimize database schemas",
      "Implement security and authentication",
      "Ensure system scalability and performance",
    ],
    industryDemand: 9.0,
    remoteCompatibility: 9.3,
    learningCurve: 7.8,
    jobSecurity: 8.5,
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    category: "Analytics",
    requiredSkills: ["Business Analysis", "Requirements Gathering", "Process Modeling", "Communication"],
    preferredSkills: ["SQL", "Data Analysis", "Project Management", "Excel", "Tableau"],
    salaryRange: "mid",
    workEnvironments: ["office", "hybrid"],
    interests: ["Business", "Analytics", "Process Improvement", "Strategy"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 7.8,
    description: "Analyze business processes and requirements to drive improvements",
    responsibilities: [
      "Gather and document business requirements",
      "Analyze business processes and workflows",
      "Create process models and documentation",
      "Facilitate stakeholder meetings and workshops",
    ],
    industryDemand: 8.0,
    remoteCompatibility: 7.5,
    learningCurve: 6.5,
    jobSecurity: 7.8,
  },
  {
    id: "qa-engineer",
    title: "QA Engineer",
    category: "Quality Assurance",
    requiredSkills: ["Software Testing", "Test Automation", "Bug Tracking", "Quality Assurance"],
    preferredSkills: ["Selenium", "Python", "JavaScript", "API Testing", "Performance Testing"],
    salaryRange: "mid",
    workEnvironments: ["remote", "hybrid", "office"],
    interests: ["Technology", "Quality", "Problem Solving", "Attention to Detail"],
    experienceLevel: ["entry", "mid", "senior"],
    education: ["bachelors", "masters"],
    growthPotential: 7.5,
    description: "Ensure software quality through testing and automation",
    responsibilities: [
      "Design and execute test plans",
      "Develop automated test scripts",
      "Identify and report software defects",
      "Collaborate with development teams",
    ],
    industryDemand: 8.2,
    remoteCompatibility: 8.5,
    learningCurve: 6.8,
    jobSecurity: 8.0,
  },
]

// Utility functions for career database
export function getCareerById(id: string): Career | undefined {
  return CAREER_DATABASE.find((career) => career.id === id)
}

export function getCareersByCategory(category: string): Career[] {
  return CAREER_DATABASE.filter((career) => career.category === category)
}

export function getAllCategories(): string[] {
  return [...new Set(CAREER_DATABASE.map((career) => career.category))]
}

export function getAllSkills(): string[] {
  const allSkills = new Set<string>()
  CAREER_DATABASE.forEach((career) => {
    career.requiredSkills.forEach((skill) => allSkills.add(skill))
    career.preferredSkills.forEach((skill) => allSkills.add(skill))
  })
  return Array.from(allSkills).sort()
}

export function getCareersBySkill(skill: string): Career[] {
  return CAREER_DATABASE.filter(
    (career) => career.requiredSkills.includes(skill) || career.preferredSkills.includes(skill),
  )
}

export function getCareersByExperienceLevel(level: string): Career[] {
  return CAREER_DATABASE.filter((career) => career.experienceLevel.includes(level))
}

export function getCareersBySalaryRange(range: string): Career[] {
  return CAREER_DATABASE.filter((career) => career.salaryRange === range)
}

// Market insights and statistics
export const MARKET_INSIGHTS = {
  highDemandSkills: ["Python", "JavaScript", "Machine Learning", "Cloud Computing", "React"],
  emergingFields: ["AI & ML", "Cybersecurity", "Data Science", "DevOps"],
  remoteCompatibleCareers: CAREER_DATABASE.filter((career) => career.remoteCompatibility >= 8.0).map(
    (career) => career.title,
  ),
  highGrowthCareers: CAREER_DATABASE.filter((career) => career.growthPotential >= 9.0).map((career) => career.title),
  entryLevelFriendly: CAREER_DATABASE.filter((career) => career.experienceLevel.includes("entry")).map(
    (career) => career.title,
  ),
}
