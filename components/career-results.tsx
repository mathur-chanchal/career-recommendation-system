"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  DollarSign,
  MapPin,
  Star,
  BookOpen,
  Target,
  BarChart3,
  Wifi,
  Shield,
  ChevronRight,
  Award,
  Users,
  Clock,
} from "lucide-react"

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

interface CareerResultsProps {
  recommendations: CareerRecommendation[]
  userProfile: UserProfile
}

export function CareerResults({ recommendations, userProfile }: CareerResultsProps) {
  const [selectedCareer, setSelectedCareer] = useState<CareerRecommendation | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100"
    if (score >= 60) return "text-yellow-600 bg-yellow-100"
    return "text-red-600 bg-red-100"
  }

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600"
    if (score >= 6) return "text-yellow-600"
    return "text-red-600"
  }

  const renderCareerCard = (career: CareerRecommendation, index: number) => (
    <Card
      key={career.title}
      className={`cursor-pointer transition-all hover:shadow-lg ${
        selectedCareer?.title === career.title ? "ring-2 ring-primary" : ""
      }`}
      onClick={() => setSelectedCareer(career)}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl font-bold text-muted-foreground">#{index + 1}</span>
              {career.title}
            </CardTitle>
            <CardDescription className="mt-1">{career.description}</CardDescription>
          </div>
          <Badge className={`ml-2 ${getMatchScoreColor(career.matchScore)}`}>{career.matchScore}% Match</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">{career.salaryRange}</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Growth: {career.growthPotential}/10</span>
          </div>
        </div>

        {/* Match Reasons */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Why it matches:</h4>
          <div className="space-y-1">
            {career.matchReasons.slice(0, 2).map((reason, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                {reason}
              </div>
            ))}
          </div>
        </div>

        {/* Skills Overview */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-muted-foreground">Required Skills:</h4>
          <div className="flex flex-wrap gap-1">
            {career.requiredSkills.slice(0, 4).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className={`text-xs ${
                  userProfile.skills[skill] >= 7
                    ? "bg-green-50 text-green-700 border-green-200"
                    : userProfile.skills[skill] >= 4
                      ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                      : "bg-red-50 text-red-700 border-red-200"
                }`}
              >
                {skill}
              </Badge>
            ))}
            {career.requiredSkills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{career.requiredSkills.length - 4} more
              </Badge>
            )}
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full bg-transparent"
          onClick={(e) => {
            e.stopPropagation()
            setSelectedCareer(career)
          }}
        >
          View Details <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </CardContent>
    </Card>
  )

  const renderDetailedView = () => {
    if (!selectedCareer) return null

    return (
      <Card className="col-span-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{selectedCareer.title}</CardTitle>
              <CardDescription className="text-base mt-1">{selectedCareer.description}</CardDescription>
            </div>
            <Badge className={`text-lg px-3 py-1 ${getMatchScoreColor(selectedCareer.matchScore)}`}>
              {selectedCareer.matchScore}% Match
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="learning">Learning Path</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Salary Range</p>
                        <p className="font-semibold">{selectedCareer.salaryRange}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Growth Potential</p>
                        <p className="font-semibold">{selectedCareer.growthPotential}/10</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Work Environment</p>
                        <p className="font-semibold capitalize">{selectedCareer.workEnvironment.join(", ")}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Match Reasons */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Why This Career Matches You
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {selectedCareer.matchReasons.map((reason, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Career Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Industry Demand
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Progress value={selectedCareer.industryDemand * 10} className="h-2" />
                      <p className={`text-sm font-medium ${getScoreColor(selectedCareer.industryDemand)}`}>
                        {selectedCareer.industryDemand}/10
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Wifi className="h-4 w-4" />
                      Remote Compatibility
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Progress value={selectedCareer.remoteCompatibility * 10} className="h-2" />
                      <p className={`text-sm font-medium ${getScoreColor(selectedCareer.remoteCompatibility)}`}>
                        {selectedCareer.remoteCompatibility}/10
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Job Security
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Progress value={selectedCareer.jobSecurity * 10} className="h-2" />
                      <p className={`text-sm font-medium ${getScoreColor(selectedCareer.jobSecurity)}`}>
                        {selectedCareer.jobSecurity}/10
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="space-y-6 mt-6">
              {/* Required Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Required Skills Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedCareer.requiredSkills.map((skill) => {
                      const userLevel = userProfile.skills[skill] || 0
                      const isStrong = userLevel >= 7
                      const isModerate = userLevel >= 4

                      return (
                        <div key={skill} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium">{skill}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-muted-foreground">Your Level: {userLevel}/10</span>
                              <Badge
                                variant={isStrong ? "default" : isModerate ? "secondary" : "destructive"}
                                className="text-xs"
                              >
                                {isStrong ? "Strong" : isModerate ? "Moderate" : "Needs Work"}
                              </Badge>
                            </div>
                          </div>
                          <Progress value={userLevel * 10} className="h-2" />
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Skill Gaps */}
              {selectedCareer.skillGaps.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Target className="h-5 w-5 text-orange-500" />
                      Skills to Improve
                    </CardTitle>
                    <CardDescription>Focus on these skills to increase your match score</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {selectedCareer.skillGaps.map((skill) => (
                        <div
                          key={skill}
                          className="flex items-center justify-between p-3 bg-orange-50 border border-orange-200 rounded-lg"
                        >
                          <span className="font-medium text-orange-800">{skill}</span>
                          <Badge variant="outline" className="text-orange-600 border-orange-300">
                            Priority
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="learning" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Personalized Learning Path
                  </CardTitle>
                  <CardDescription>Recommended steps to prepare for this career</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedCareer.learningPath.map((step, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{step}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              Estimated: {Math.floor(Math.random() * 4) + 2}-{Math.floor(Math.random() * 4) + 6} weeks
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Career Outlook
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Job Market Demand</span>
                        <Badge variant={selectedCareer.industryDemand >= 8 ? "default" : "secondary"}>
                          {selectedCareer.industryDemand >= 8
                            ? "High"
                            : selectedCareer.industryDemand >= 6
                              ? "Medium"
                              : "Low"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Growth Trajectory</span>
                        <Badge variant={selectedCareer.growthPotential >= 8.5 ? "default" : "secondary"}>
                          {selectedCareer.growthPotential >= 8.5
                            ? "Excellent"
                            : selectedCareer.growthPotential >= 7
                              ? "Good"
                              : "Moderate"}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Job Security</span>
                        <Badge variant={selectedCareer.jobSecurity >= 8 ? "default" : "secondary"}>
                          {selectedCareer.jobSecurity >= 8
                            ? "Stable"
                            : selectedCareer.jobSecurity >= 6
                              ? "Moderate"
                              : "Variable"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Star className="h-5 w-5 text-primary" />
                      Match Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm">Overall Match</span>
                          <span className="text-sm font-medium">{selectedCareer.matchScore}%</span>
                        </div>
                        <Progress value={selectedCareer.matchScore} className="h-2" />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {selectedCareer.matchScore >= 80
                          ? "Excellent match! This career aligns very well with your profile."
                          : selectedCareer.matchScore >= 60
                            ? "Good match! Consider developing the highlighted skills."
                            : "Moderate match. Significant skill development may be needed."}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    )
  }

  if (recommendations.length === 0) {
    return (
      <Card className="text-center py-12">
        <CardContent>
          <div className="space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Target className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No Recommendations Found</h3>
              <p className="text-muted-foreground">Try adjusting your skills and preferences to get better matches.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Your Career Recommendations</h2>
        <p className="text-muted-foreground">
          Based on your skills, interests, and preferences, here are {recommendations.length} career matches
        </p>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendations.map((career, index) => renderCareerCard(career, index))}
      </div>

      {/* Detailed View */}
      {selectedCareer && <div className="mt-8">{renderDetailedView()}</div>}

      {/* Summary Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recommendation Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{recommendations.length}</div>
              <div className="text-sm text-muted-foreground">Total Matches</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {recommendations.filter((r) => r.matchScore >= 80).length}
              </div>
              <div className="text-sm text-muted-foreground">Excellent Matches</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {Math.round(recommendations.reduce((sum, r) => sum + r.matchScore, 0) / recommendations.length)}%
              </div>
              <div className="text-sm text-muted-foreground">Average Match</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {recommendations.filter((r) => r.remoteCompatibility >= 8).length}
              </div>
              <div className="text-sm text-muted-foreground">Remote-Friendly</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
