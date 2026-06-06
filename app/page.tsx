"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Brain, Target, TrendingUp, Users, Code, Database, Palette, Calculator } from "lucide-react"
import { MLRecommendationEngine } from "@/components/ml-engine"
import { CareerResults } from "@/components/career-results"
import { MLVisualization } from "@/components/ml-visualization"
import { MLDashboard } from "@/components/ml-dashboard"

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

const skillCategories = [
  { name: "Programming", icon: Code, skills: ["JavaScript", "Python", "Java", "C++", "React", "Node.js"] },
  {
    name: "Data Science",
    icon: Database,
    skills: ["Machine Learning", "Statistics", "SQL", "Data Analysis", "R", "Pandas"],
  },
  {
    name: "Design",
    icon: Palette,
    skills: ["UI/UX Design", "Graphic Design", "Figma", "Adobe Creative Suite", "Prototyping"],
  },
  {
    name: "Analytics",
    icon: Calculator,
    skills: ["Business Analysis", "Market Research", "Excel", "Tableau", "Power BI"],
  },
]

const interests = [
  "Technology",
  "Healthcare",
  "Finance",
  "Education",
  "Entertainment",
  "E-commerce",
  "Gaming",
  "Social Media",
  "Artificial Intelligence",
  "Cybersecurity",
  "Mobile Apps",
  "Web Development",
]

export default function MLCareerSystem() {
  const [currentStep, setCurrentStep] = useState(0)
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: "",
    education: "",
    experience: "",
    interests: [],
    skills: {},
    preferences: {
      workEnvironment: "",
      salaryExpectation: "",
      workLifeBalance: 5,
    },
  })
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const steps = [
    { title: "Personal Info", icon: Users },
    { title: "Skills Assessment", icon: Brain },
    { title: "Preferences", icon: Target },
    { title: "ML Analysis", icon: TrendingUp },
  ]

  const handleSkillChange = (skill: string, value: number) => {
    setUserProfile((prev) => ({
      ...prev,
      skills: { ...prev.skills, [skill]: value },
    }))
  }

  const handleInterestToggle = (interest: string) => {
    setUserProfile((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const generateRecommendations = async () => {
    setIsAnalyzing(true)
    // Simulate ML processing time
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const mlEngine = new MLRecommendationEngine()
    const results = mlEngine.generateRecommendations(userProfile)
    setRecommendations(results)
    setIsAnalyzing(false)
    setCurrentStep(3)
  }

  const renderPersonalInfo = () => (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          Personal Information
        </CardTitle>
        <CardDescription>Tell us about yourself to get personalized career recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={userProfile.name}
            onChange={(e) => setUserProfile((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="Enter your full name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="education">Education Level</Label>
          <Select onValueChange={(value) => setUserProfile((prev) => ({ ...prev, education: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select your education level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high-school">High School</SelectItem>
              <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
              <SelectItem value="masters">Master's Degree</SelectItem>
              <SelectItem value="phd">PhD</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="experience">Experience Level</Label>
          <Select onValueChange={(value) => setUserProfile((prev) => ({ ...prev, experience: value }))}>
            <SelectTrigger>
              <SelectValue placeholder="Select your experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
              <SelectItem value="mid">Mid Level (2-5 years)</SelectItem>
              <SelectItem value="senior">Senior Level (5+ years)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Areas of Interest</Label>
          <div className="grid grid-cols-2 gap-2">
            {interests.map((interest) => (
              <div key={interest} className="flex items-center space-x-2">
                <Checkbox
                  id={interest}
                  checked={userProfile.interests.includes(interest)}
                  onCheckedChange={() => handleInterestToggle(interest)}
                />
                <Label htmlFor={interest} className="text-sm">
                  {interest}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )

  const renderSkillsAssessment = () => (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          Skills Assessment
        </CardTitle>
        <CardDescription>Rate your proficiency in different skill areas (1-10 scale)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <div key={category.name} className="space-y-4">
              <div className="flex items-center gap-2">
                <category.icon className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">{category.name}</h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="space-y-2">
                    <div className="flex justify-between">
                      <Label className="text-sm">{skill}</Label>
                      <span className="text-sm text-muted-foreground">{userProfile.skills[skill] || 0}/10</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={userProfile.skills[skill] || 0}
                      onChange={(e) => handleSkillChange(skill, Number.parseInt(e.target.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )

  const renderPreferences = () => (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-primary" />
          Career Preferences
        </CardTitle>
        <CardDescription>Help us understand your ideal work environment and goals</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label>Preferred Work Environment</Label>
          <Select
            onValueChange={(value) =>
              setUserProfile((prev) => ({
                ...prev,
                preferences: { ...prev.preferences, workEnvironment: value },
              }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select work environment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="remote">Remote</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
              <SelectItem value="office">Office</SelectItem>
              <SelectItem value="flexible">Flexible</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Salary Expectation</Label>
          <Select
            onValueChange={(value) =>
              setUserProfile((prev) => ({
                ...prev,
                preferences: { ...prev.preferences, salaryExpectation: value },
              }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select salary range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">₹40,000 - ₹60,000</SelectItem>
              <SelectItem value="mid">₹60,000 - ₹90,000</SelectItem>
              <SelectItem value="senior">₹90,000 - ₹120,000</SelectItem>
              <SelectItem value="executive">₹120,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Work-Life Balance Priority (1-10)</Label>
          <div className="space-y-2">
            <input
              type="range"
              min="1"
              max="10"
              value={userProfile.preferences.workLifeBalance}
              onChange={(e) =>
                setUserProfile((prev) => ({
                  ...prev,
                  preferences: { ...prev.preferences, workLifeBalance: Number.parseInt(e.target.value) },
                }))
              }
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Low Priority</span>
              <span>{userProfile.preferences.workLifeBalance}/10</span>
              <span>High Priority</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">ML Career Recommendation System</h1>
          <p className="text-lg text-muted-foreground">
            Discover your ideal career path using machine learning algorithms
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    index <= currentStep
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-muted-foreground text-muted-foreground"
                  }`}
                >
                  <step.icon className="h-5 w-5" />
                </div>
                <span className={`ml-2 text-sm ${index <= currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-8 h-0.5 mx-4 ${index < currentStep ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="flex justify-center">
          {currentStep === 0 && renderPersonalInfo()}
          {currentStep === 1 && renderSkillsAssessment()}
          {currentStep === 2 && renderPreferences()}
          {currentStep === 3 && (
            <div className="w-full max-w-6xl space-y-6">
              {isAnalyzing ? (
                <MLVisualization />
              ) : (
                <div className="space-y-8">
                  <CareerResults recommendations={recommendations} userProfile={userProfile} />
                  <MLDashboard userProfile={userProfile} recommendations={recommendations} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center mt-8 space-x-4">
          {currentStep > 0 && currentStep < 3 && (
            <Button variant="outline" onClick={() => setCurrentStep((prev) => prev - 1)}>
              Previous
            </Button>
          )}
          {currentStep < 2 && (
            <Button
              onClick={() => setCurrentStep((prev) => prev + 1)}
              disabled={
                (currentStep === 0 && (!userProfile.name || !userProfile.education)) ||
                (currentStep === 1 && Object.keys(userProfile.skills).length === 0)
              }
            >
              Next
            </Button>
          )}
          {currentStep === 2 && (
            <Button onClick={generateRecommendations} disabled={!userProfile.preferences.workEnvironment}>
              Generate Recommendations
            </Button>
          )}
          {currentStep === 3 && !isAnalyzing && (
            <Button
              onClick={() => {
                setCurrentStep(0)
                setRecommendations([])
                setUserProfile({
                  name: "",
                  education: "",
                  experience: "",
                  interests: [],
                  skills: {},
                  preferences: {
                    workEnvironment: "",
                    salaryExpectation: "",
                    workLifeBalance: 5,
                  },
                })
              }}
            >
              Start Over
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
