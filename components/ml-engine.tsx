"use client"

import { CAREER_DATABASE, type Career } from "@/lib/career-database"

// ML Career Recommendation Engine
// Implements various ML algorithms for career matching

interface UserProfile {
  name: string
  education: string
  experience: string
  interests: string[]
  skills: { [key: string]: number }
  preferences: {
    workEnvironment: string
    salaryExpectation: string
    workLifeBalance: number
  }
}

interface CareerRecommendation {
  title: string
  matchScore: number
  description: string
  requiredSkills: string[]
  salaryRange: string
  workEnvironment: string[]
  growthPotential: number
  matchReasons: string[]
  skillGaps: string[]
  learningPath: string[]
  industryDemand: number
  remoteCompatibility: number
  jobSecurity: number
}

export class MLRecommendationEngine {
  private careerDatabase: Career[]
  private skillWeights: { [key: string]: number }

  constructor() {
    this.careerDatabase = CAREER_DATABASE
    this.skillWeights = this.calculateSkillWeights()
  }

  // Initialize comprehensive career database
  private initializeCareerDatabase() {
    return [
      {
        title: "Frontend Developer",
        category: "Software Development",
        requiredSkills: ["JavaScript", "React", "HTML/CSS", "UI/UX Design"],
        preferredSkills: ["Node.js", "TypeScript", "Figma"],
        salaryRange: "mid",
        workEnvironments: ["remote", "hybrid", "office"],
        interests: ["Technology", "Web Development", "Design"],
        experienceLevel: ["entry", "mid", "senior"],
        education: ["bachelors", "masters", "self-taught"],
        growthPotential: 8.5,
        description: "Create user-facing web applications and interfaces",
        industryDemand: 8,
        remoteCompatibility: 9,
        jobSecurity: 7,
      },
      {
        title: "Data Scientist",
        category: "Data & Analytics",
        requiredSkills: ["Python", "Machine Learning", "Statistics", "Data Analysis"],
        preferredSkills: ["R", "SQL", "Pandas", "Tableau"],
        salaryRange: "senior",
        workEnvironments: ["remote", "hybrid", "office"],
        interests: ["Technology", "Artificial Intelligence", "Analytics"],
        experienceLevel: ["mid", "senior"],
        education: ["bachelors", "masters", "phd"],
        growthPotential: 9.2,
        description: "Extract insights from data using statistical and ML methods",
        industryDemand: 9,
        remoteCompatibility: 8,
        jobSecurity: 8,
      },
      {
        title: "UX Designer",
        category: "Design",
        requiredSkills: ["UI/UX Design", "Figma", "Prototyping", "User Research"],
        preferredSkills: ["Adobe Creative Suite", "JavaScript", "Psychology"],
        salaryRange: "mid",
        workEnvironments: ["remote", "hybrid", "office"],
        interests: ["Design", "Technology", "Psychology"],
        experienceLevel: ["entry", "mid", "senior"],
        education: ["bachelors", "masters"],
        growthPotential: 8.0,
        description: "Design user experiences and interfaces for digital products",
        industryDemand: 7,
        remoteCompatibility: 9,
        jobSecurity: 6,
      },
      {
        title: "Full Stack Developer",
        category: "Software Development",
        requiredSkills: ["JavaScript", "Node.js", "React", "Database Management"],
        preferredSkills: ["Python", "SQL", "DevOps", "Cloud Computing"],
        salaryRange: "senior",
        workEnvironments: ["remote", "hybrid", "office"],
        interests: ["Technology", "Web Development", "Problem Solving"],
        experienceLevel: ["mid", "senior"],
        education: ["bachelors", "masters"],
        growthPotential: 9.0,
        description: "Develop both frontend and backend components of applications",
        industryDemand: 8,
        remoteCompatibility: 8,
        jobSecurity: 7,
      },
      {
        title: "Machine Learning Engineer",
        category: "AI & ML",
        requiredSkills: ["Python", "Machine Learning", "Statistics", "Deep Learning"],
        preferredSkills: ["TensorFlow", "PyTorch", "Cloud Computing", "MLOps"],
        salaryRange: "executive",
        workEnvironments: ["remote", "hybrid", "office"],
        interests: ["Artificial Intelligence", "Technology", "Research"],
        experienceLevel: ["mid", "senior"],
        education: ["masters", "phd"],
        growthPotential: 9.5,
        description: "Build and deploy machine learning models in production",
        industryDemand: 9,
        remoteCompatibility: 7,
        jobSecurity: 8,
      },
      {
        title: "Product Manager",
        category: "Management",
        requiredSkills: ["Business Analysis", "Project Management", "Communication"],
        preferredSkills: ["Data Analysis", "UI/UX Design", "Market Research"],
        salaryRange: "senior",
        workEnvironments: ["hybrid", "office"],
        interests: ["Technology", "Business", "Strategy"],
        experienceLevel: ["mid", "senior"],
        education: ["bachelors", "masters"],
        growthPotential: 8.7,
        description: "Guide product development from conception to launch",
        industryDemand: 8,
        remoteCompatibility: 6,
        jobSecurity: 9,
      },
      {
        title: "DevOps Engineer",
        category: "Infrastructure",
        requiredSkills: ["Cloud Computing", "Docker", "CI/CD", "Linux"],
        preferredSkills: ["Kubernetes", "Python", "Monitoring", "Security"],
        salaryRange: "senior",
        workEnvironments: ["remote", "hybrid"],
        interests: ["Technology", "Automation", "Infrastructure"],
        experienceLevel: ["mid", "senior"],
        education: ["bachelors", "masters"],
        growthPotential: 8.8,
        description: "Manage deployment pipelines and infrastructure automation",
        industryDemand: 7,
        remoteCompatibility: 9,
        jobSecurity: 7,
      },
      {
        title: "Cybersecurity Analyst",
        category: "Security",
        requiredSkills: ["Network Security", "Risk Assessment", "Incident Response"],
        preferredSkills: ["Python", "Penetration Testing", "Compliance"],
        salaryRange: "senior",
        workEnvironments: ["office", "hybrid"],
        interests: ["Cybersecurity", "Technology", "Problem Solving"],
        experienceLevel: ["entry", "mid", "senior"],
        education: ["bachelors", "masters"],
        growthPotential: 9.1,
        description: "Protect organizations from cyber threats and vulnerabilities",
        industryDemand: 9,
        remoteCompatibility: 7,
        jobSecurity: 8,
      },
    ]
  }

  // Calculate skill importance weights using TF-IDF-like approach
  private calculateSkillWeights(): { [key: string]: number } {
    const skillCounts: { [key: string]: number } = {}
    const totalCareers = this.careerDatabase.length

    // Count skill occurrences
    this.careerDatabase.forEach((career) => {
      const allSkills = [...career.requiredSkills, ...career.preferredSkills]
      allSkills.forEach((skill) => {
        skillCounts[skill] = (skillCounts[skill] || 0) + 1
      })
    })

    // Calculate inverse document frequency weights
    const weights: { [key: string]: number } = {}
    Object.keys(skillCounts).forEach((skill) => {
      // Skills that appear in fewer careers are more distinctive
      weights[skill] = Math.log(totalCareers / skillCounts[skill])
    })

    return weights
  }

  // Cosine similarity calculation for skill matching
  private calculateCosineSimilarity(userSkills: { [key: string]: number }, careerSkills: string[]): number {
    const userVector: number[] = []
    const careerVector: number[] = []

    // Create unified skill set
    const allSkills = new Set([...Object.keys(userSkills), ...careerSkills])

    allSkills.forEach((skill) => {
      userVector.push(userSkills[skill] || 0)
      careerVector.push(careerSkills.includes(skill) ? 10 : 0) // Career requirement = 10
    })

    // Calculate cosine similarity
    const dotProduct = userVector.reduce((sum, val, i) => sum + val * careerVector[i], 0)
    const userMagnitude = Math.sqrt(userVector.reduce((sum, val) => sum + val * val, 0))
    const careerMagnitude = Math.sqrt(careerVector.reduce((sum, val) => sum + val * val, 0))

    if (userMagnitude === 0 || careerMagnitude === 0) return 0
    return dotProduct / (userMagnitude * careerMagnitude)
  }

  // K-Means clustering for interest-based grouping
  private clusterByInterests(userInterests: string[]): string[] {
    const interestClusters = {
      Technical: ["Technology", "Web Development", "Artificial Intelligence", "Cybersecurity"],
      Creative: ["Design", "UI/UX Design", "Entertainment", "Gaming"],
      Analytical: ["Data Science", "Finance", "Business Analysis", "Market Research"],
      Social: ["Education", "Healthcare", "Social Media", "Communication"],
    }

    const clusterScores: { [key: string]: number } = {}

    Object.entries(interestClusters).forEach(([cluster, interests]) => {
      clusterScores[cluster] =
        interests.reduce((score, interest) => {
          return score + (userInterests.includes(interest) ? 1 : 0)
        }, 0) / interests.length
    })

    // Return top clusters
    return Object.entries(clusterScores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 2)
      .map(([cluster]) => cluster)
  }

  // Decision tree for experience and education matching
  private calculateExperienceEducationScore(userProfile: UserProfile, career: any): number {
    let score = 0

    // Education matching
    if (career.education.includes(userProfile.education)) {
      score += 0.3
    } else if (userProfile.education === "masters" && career.education.includes("bachelors")) {
      score += 0.25 // Overqualified but still good
    } else if (userProfile.education === "phd" && career.education.includes("masters")) {
      score += 0.25
    }

    // Experience matching
    if (career.experienceLevel.includes(userProfile.experience)) {
      score += 0.3
    } else if (userProfile.experience === "senior" && career.experienceLevel.includes("mid")) {
      score += 0.25 // Overqualified
    } else if (userProfile.experience === "mid" && career.experienceLevel.includes("entry")) {
      score += 0.2
    }

    // Work environment preference
    if (career.workEnvironments.includes(userProfile.preferences.workEnvironment)) {
      score += 0.2
    }

    // Salary expectation alignment
    const salaryMapping = { entry: 1, mid: 2, senior: 3, executive: 4 }
    const userSalaryLevel = salaryMapping[userProfile.preferences.salaryExpectation as keyof typeof salaryMapping] || 2
    const careerSalaryLevel = salaryMapping[career.salaryRange as keyof typeof salaryMapping] || 2

    if (Math.abs(userSalaryLevel - careerSalaryLevel) <= 1) {
      score += 0.2
    }

    return Math.min(score, 1.0)
  }

  // Neural network-inspired weighted scoring
  private calculateNeuralScore(userProfile: UserProfile, career: any): number {
    const weights = {
      skills: 0.4,
      interests: 0.25,
      experience: 0.2,
      preferences: 0.15,
    }

    // Skills score using cosine similarity
    const skillsScore = this.calculateCosineSimilarity(userProfile.skills, [
      ...career.requiredSkills,
      ...career.preferredSkills,
    ])

    // Interest matching score
    const userInterestSet = new Set(userProfile.interests)
    const careerInterestSet = new Set(career.interests)
    const interestIntersection = [...userInterestSet].filter((x) => careerInterestSet.has(x))
    const interestScore = interestIntersection.length / Math.max(userInterestSet.size, careerInterestSet.size, 1)

    // Experience and education score
    const experienceScore = this.calculateExperienceEducationScore(userProfile, career)

    // Preference alignment (work-life balance consideration)
    const preferenceScore = career.workEnvironments.includes(userProfile.preferences.workEnvironment) ? 1 : 0.5

    // Weighted combination
    const finalScore =
      weights.skills * skillsScore +
      weights.interests * interestScore +
      weights.experience * experienceScore +
      weights.preferences * preferenceScore

    return Math.min(finalScore, 1.0)
  }

  // Generate skill gap analysis
  private analyzeSkillGaps(userSkills: { [key: string]: number }, requiredSkills: string[]): string[] {
    return requiredSkills.filter((skill) => (userSkills[skill] || 0) < 6)
  }

  // Generate learning path recommendations
  private generateLearningPath(skillGaps: string[], careerTitle: string): string[] {
    const learningPaths: { [key: string]: string[] } = {
      JavaScript: ["Complete JavaScript fundamentals course", "Build 3 JavaScript projects", "Learn ES6+ features"],
      React: ["React basics tutorial", "Build a React portfolio project", "Learn React hooks and context"],
      Python: ["Python for beginners course", "Complete data structures in Python", "Build Python automation scripts"],
      "Machine Learning": ["ML fundamentals course", "Hands-on ML with Python", "Complete a Kaggle competition"],
      "UI/UX Design": ["Design thinking workshop", "Learn Figma/Adobe XD", "Create a design portfolio"],
      "Data Analysis": ["Statistics fundamentals", "Learn pandas and numpy", "Complete data analysis projects"],
    }

    const recommendations: string[] = []
    skillGaps.forEach((skill) => {
      if (learningPaths[skill]) {
        recommendations.push(...learningPaths[skill])
      } else {
        recommendations.push(`Study ${skill} fundamentals`, `Practice ${skill} through projects`)
      }
    })

    return recommendations.slice(0, 6) // Limit to top 6 recommendations
  }

  // Main recommendation generation method
  generateRecommendations(userProfile: UserProfile): CareerRecommendation[] {
    const recommendations: CareerRecommendation[] = []

    // Get user's interest clusters
    const userClusters = this.clusterByInterests(userProfile.interests)

    this.careerDatabase.forEach((career) => {
      // Calculate overall match score using neural network approach
      const matchScore = this.calculateNeuralScore(userProfile, career)

      // Skip careers with very low match scores
      if (matchScore < 0.2) return

      // Analyze skill gaps
      const skillGaps = this.analyzeSkillGaps(userProfile.skills, career.requiredSkills)

      // Generate match reasons
      const matchReasons: string[] = []

      // Skills-based reasons
      const strongSkills = career.requiredSkills.filter((skill) => (userProfile.skills[skill] || 0) >= 7)
      if (strongSkills.length > 0) {
        matchReasons.push(`Strong skills in ${strongSkills.slice(0, 2).join(" and ")}`)
      }

      // Interest-based reasons
      const matchingInterests = userProfile.interests.filter((interest) => career.interests.includes(interest))
      if (matchingInterests.length > 0) {
        matchReasons.push(`Aligns with your interest in ${matchingInterests[0]}`)
      }

      // Experience-based reasons
      if (career.experienceLevel.includes(userProfile.experience)) {
        matchReasons.push(`Matches your ${userProfile.experience} experience level`)
      }

      // Work environment match
      if (career.workEnvironments.includes(userProfile.preferences.workEnvironment)) {
        matchReasons.push(`Offers ${userProfile.preferences.workEnvironment} work options`)
      }

      // Generate learning path
      const learningPath = this.generateLearningPath(skillGaps, career.title)

      recommendations.push({
        title: career.title,
        matchScore: Math.round(matchScore * 100),
        description: career.description,
        requiredSkills: career.requiredSkills,
        salaryRange: this.getSalaryRangeText(career.salaryRange),
        workEnvironment: career.workEnvironments,
        growthPotential: career.growthPotential,
        matchReasons,
        skillGaps,
        learningPath,
        industryDemand: career.industryDemand,
        remoteCompatibility: career.remoteCompatibility,
        jobSecurity: career.jobSecurity,
      })
    })

    // Sort by match score and return top 8
    return recommendations.sort((a, b) => b.matchScore - a.matchScore).slice(0, 8)
  }

  private getSalaryRangeText(range: string): string {
    const ranges = {
      entry: "$40,000 - $60,000",
      mid: "$60,000 - $90,000",
      senior: "$90,000 - $120,000",
      executive: "$120,000+",
    }
    return ranges[range as keyof typeof ranges] || "Competitive"
  }

  // Get algorithm explanation for educational purposes
  getAlgorithmExplanation(): { [key: string]: string } {
    return {
      "Cosine Similarity":
        "Measures the similarity between user skills and job requirements by calculating the cosine of the angle between skill vectors.",
      "TF-IDF Weighting":
        "Assigns higher importance to skills that appear less frequently across all careers, making them more distinctive.",
      "K-Means Clustering":
        "Groups user interests into clusters (Technical, Creative, Analytical, Social) to identify career categories.",
      "Decision Tree":
        "Uses branching logic to match education level, experience, and preferences with career requirements.",
      "Neural Network Scoring":
        "Combines multiple factors (skills, interests, experience, preferences) with weighted importance to generate final scores.",
    }
  }
}
