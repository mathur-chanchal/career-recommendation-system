"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Brain, BarChart3, Network, Target, Users, BookOpen, Play, Pause, RotateCcw } from "lucide-react"
import { MLRecommendationEngine } from "@/components/ml-engine"

interface MLDashboardProps {
  userProfile?: any
  recommendations?: any[]
}

export function MLDashboard({ userProfile, recommendations = [] }: MLDashboardProps) {
  const [activeAlgorithm, setActiveAlgorithm] = useState("cosine")
  const [isAnimating, setIsAnimating] = useState(false)
  const [animationStep, setAnimationStep] = useState(0)
  const [mlEngine] = useState(() => new MLRecommendationEngine())

  const algorithms = [
    {
      id: "cosine",
      name: "Cosine Similarity",
      icon: Target,
      description: "Measures similarity between user skills and job requirements",
      color: "bg-blue-500",
    },
    {
      id: "clustering",
      name: "K-Means Clustering",
      icon: Users,
      description: "Groups interests into meaningful categories",
      color: "bg-green-500",
    },
    {
      id: "neural",
      name: "Neural Scoring",
      icon: Brain,
      description: "Combines multiple factors with weighted importance",
      color: "bg-purple-500",
    },
    {
      id: "decision",
      name: "Decision Tree",
      icon: Network,
      description: "Matches experience and education requirements",
      color: "bg-orange-500",
    },
  ]

  const startAnimation = () => {
    setIsAnimating(true)
    setAnimationStep(0)
    const interval = setInterval(() => {
      setAnimationStep((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnimating(false)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  const resetAnimation = () => {
    setIsAnimating(false)
    setAnimationStep(0)
  }

  const renderCosineSimilarity = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-blue-500" />
            Cosine Similarity Visualization
          </CardTitle>
          <CardDescription>
            Shows how similar your skills are to job requirements using vector mathematics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Skill Vector Visualization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold">Your Skills Vector</h4>
              <div className="space-y-2">
                {userProfile &&
                  Object.entries(userProfile.skills)
                    .slice(0, 5)
                    .map(([skill, level]: [string, any]) => (
                      <div key={skill} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{skill}</span>
                          <span>{level}/10</span>
                        </div>
                        <Progress value={level * 10} className="h-2" />
                      </div>
                    ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Job Requirements Vector</h4>
              <div className="space-y-2">
                {["JavaScript", "React", "Python", "UI/UX Design", "Data Analysis"].map((skill) => (
                  <div key={skill} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{skill}</span>
                      <span>Required</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Similarity Score */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-blue-600">
                  {recommendations.length > 0 ? `${recommendations[0]?.matchScore || 85}%` : "85%"}
                </div>
                <div className="text-sm text-blue-700">Cosine Similarity Score</div>
                <div className="text-xs text-blue-600">cos(θ) = (A · B) / (||A|| × ||B||)</div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Algorithm Explanation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How Cosine Similarity Works</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-500 mb-2">1</div>
              <div className="text-sm font-medium mb-1">Create Vectors</div>
              <div className="text-xs text-muted-foreground">
                Convert skills and requirements into numerical vectors
              </div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-500 mb-2">2</div>
              <div className="text-sm font-medium mb-1">Calculate Dot Product</div>
              <div className="text-xs text-muted-foreground">Multiply corresponding vector elements</div>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold text-blue-500 mb-2">3</div>
              <div className="text-sm font-medium mb-1">Normalize</div>
              <div className="text-xs text-muted-foreground">Divide by vector magnitudes for final score</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderKMeansClustering = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-green-500" />
            K-Means Interest Clustering
          </CardTitle>
          <CardDescription>Groups your interests into meaningful career categories</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Interest Clusters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Technical",
                interests: ["Technology", "Web Development", "AI", "Cybersecurity"],
                color: "bg-green-100 text-green-800 border-green-200",
              },
              {
                name: "Creative",
                interests: ["Design", "UI/UX", "Entertainment", "Gaming"],
                color: "bg-purple-100 text-purple-800 border-purple-200",
              },
              {
                name: "Analytical",
                interests: ["Data Science", "Finance", "Business Analysis"],
                color: "bg-blue-100 text-blue-800 border-blue-200",
              },
              {
                name: "Social",
                interests: ["Education", "Healthcare", "Communication"],
                color: "bg-orange-100 text-orange-800 border-orange-200",
              },
            ].map((cluster) => (
              <Card key={cluster.name} className={`border-2 ${cluster.color}`}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{cluster.name} Cluster</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {cluster.interests.map((interest) => (
                      <Badge
                        key={interest}
                        variant="outline"
                        className={`${cluster.color} ${
                          userProfile?.interests?.includes(interest) ? "ring-2 ring-current" : ""
                        }`}
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                  {userProfile && (
                    <div className="mt-3">
                      <div className="text-sm text-muted-foreground">Your Match:</div>
                      <Progress
                        value={
                          (cluster.interests.filter((i) => userProfile.interests?.includes(i)).length /
                            cluster.interests.length) *
                          100
                        }
                        className="h-2 mt-1"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Clustering Process */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Clustering Process</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Initialize cluster centroids</span>
              <Badge variant="outline">Step 1</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Assign interests to nearest cluster</span>
              <Badge variant="outline">Step 2</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Update cluster centers</span>
              <Badge variant="outline">Step 3</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Repeat until convergence</span>
              <Badge variant="outline">Step 4</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderNeuralScoring = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-500" />
            Neural Network Scoring
          </CardTitle>
          <CardDescription>Combines multiple factors with learned weights for final recommendations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Neural Network Visualization */}
          <div className="relative">
            <div className="grid grid-cols-3 gap-8 items-center">
              {/* Input Layer */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-center">Input Features</h4>
                {["Skills", "Interests", "Experience", "Preferences"].map((feature, index) => (
                  <div
                    key={feature}
                    className="w-16 h-16 bg-purple-100 border-2 border-purple-300 rounded-full flex items-center justify-center mx-auto text-xs font-medium text-purple-700"
                  >
                    {feature}
                  </div>
                ))}
              </div>

              {/* Hidden Layer */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-center">Weighted Processing</h4>
                <div className="space-y-2">
                  {[
                    { label: "Skills", weight: 0.4 },
                    { label: "Interests", weight: 0.25 },
                    { label: "Experience", weight: 0.2 },
                    { label: "Preferences", weight: 0.15 },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>{item.label}</span>
                        <span>{item.weight}</span>
                      </div>
                      <Progress value={item.weight * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Output Layer */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-center">Career Scores</h4>
                <div className="space-y-2">
                  {recommendations.slice(0, 4).map((rec, index) => (
                    <div key={rec.title} className="text-center">
                      <div className="w-12 h-12 bg-green-100 border-2 border-green-300 rounded-full flex items-center justify-center mx-auto text-xs font-bold text-green-700">
                        {rec.matchScore}%
                      </div>
                      <div className="text-xs mt-1 truncate">{rec.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Connection Lines */}
            <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: -1 }}>
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#8b5cf6" />
                </marker>
              </defs>
              {/* Simplified connection lines */}
              <line x1="20%" y1="25%" x2="45%" y2="50%" stroke="#8b5cf6" strokeWidth="1" opacity="0.3" />
              <line x1="20%" y1="50%" x2="45%" y2="50%" stroke="#8b5cf6" strokeWidth="2" opacity="0.6" />
              <line x1="20%" y1="75%" x2="45%" y2="50%" stroke="#8b5cf6" strokeWidth="1" opacity="0.3" />
              <line x1="55%" y1="50%" x2="80%" y2="25%" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
              <line x1="55%" y1="50%" x2="80%" y2="50%" stroke="#8b5cf6" strokeWidth="2" opacity="0.7" />
              <line x1="55%" y1="50%" x2="80%" y2="75%" stroke="#8b5cf6" strokeWidth="1" opacity="0.4" />
            </svg>
          </div>
        </CardContent>
      </Card>

      {/* Activation Function */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Activation & Normalization</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Weighted Sum Formula</h4>
              <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                score = 0.4×skills + 0.25×interests + 0.2×experience + 0.15×preferences
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Normalization</h4>
              <div className="bg-muted p-3 rounded-lg font-mono text-sm">
                final_score = min(weighted_sum, 1.0) × 100
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderDecisionTree = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="h-5 w-5 text-orange-500" />
            Decision Tree Logic
          </CardTitle>
          <CardDescription>Rule-based matching for education, experience, and preferences</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Decision Tree Visualization */}
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-block p-4 bg-orange-100 border-2 border-orange-300 rounded-lg">
                <div className="font-semibold text-orange-800">User Profile</div>
                {userProfile && (
                  <div className="text-sm text-orange-600 mt-1">
                    {userProfile.education} • {userProfile.experience} • {userProfile.preferences.workEnvironment}
                  </div>
                )}
              </div>
            </div>

            {/* Decision Branches */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-2 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-orange-800">Education Match</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Exact Match</span>
                      <Badge variant="outline" className="text-green-600">
                        +30%
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Overqualified</span>
                      <Badge variant="outline" className="text-yellow-600">
                        +25%
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Underqualified</span>
                      <Badge variant="outline" className="text-red-600">
                        +10%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-orange-800">Experience Match</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Perfect Fit</span>
                      <Badge variant="outline" className="text-green-600">
                        +30%
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Senior → Mid</span>
                      <Badge variant="outline" className="text-yellow-600">
                        +25%
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Entry → Senior</span>
                      <Badge variant="outline" className="text-red-600">
                        +5%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-orange-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm text-orange-800">Preference Match</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Work Environment</span>
                      <Badge variant="outline" className="text-green-600">
                        +20%
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Salary Range</span>
                      <Badge variant="outline" className="text-green-600">
                        +20%
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Final Score */}
            <div className="text-center">
              <div className="inline-block p-4 bg-green-100 border-2 border-green-300 rounded-lg">
                <div className="font-semibold text-green-800">Final Decision Score</div>
                <div className="text-2xl font-bold text-green-600 mt-1">{userProfile ? "75%" : "Example: 75%"}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          ML Algorithm Dashboard
        </h2>
        <p className="text-muted-foreground">
          Explore how machine learning algorithms power your career recommendations
        </p>
      </div>

      {/* Algorithm Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Algorithm Explorer</span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={startAnimation}
                disabled={isAnimating}
                className="flex items-center gap-2 bg-transparent"
              >
                {isAnimating ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isAnimating ? "Running" : "Simulate"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={resetAnimation}
                className="flex items-center gap-2 bg-transparent"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {algorithms.map((algo) => (
              <Card
                key={algo.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  activeAlgorithm === algo.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setActiveAlgorithm(algo.id)}
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 ${algo.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                    <algo.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{algo.name}</h3>
                  <p className="text-xs text-muted-foreground">{algo.description}</p>
                  {isAnimating && (
                    <div className="mt-3">
                      <Progress value={animationStep} className="h-1" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Algorithm Details */}
      <div className="space-y-6">
        {activeAlgorithm === "cosine" && renderCosineSimilarity()}
        {activeAlgorithm === "clustering" && renderKMeansClustering()}
        {activeAlgorithm === "neural" && renderNeuralScoring()}
        {activeAlgorithm === "decision" && renderDecisionTree()}
      </div>

      {/* Educational Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Learn More About ML Algorithms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold">Key Concepts</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>Vector similarity measures relationships between data points</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>Clustering groups similar items together automatically</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>Neural networks learn complex patterns from data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span>Decision trees use logical rules for classification</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Real-World Applications</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <span>Recommendation systems (Netflix, Amazon)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <span>Search engines and information retrieval</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <span>Medical diagnosis and treatment planning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  <span>Financial risk assessment and fraud detection</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Algorithm Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(recommendations.reduce((sum, r) => sum + r.matchScore, 0) / recommendations.length)}%
                </div>
                <div className="text-sm text-muted-foreground">Average Match Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{recommendations.length}</div>
                <div className="text-sm text-muted-foreground">Careers Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {recommendations.filter((r) => r.matchScore >= 80).length}
                </div>
                <div className="text-sm text-muted-foreground">High Confidence</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4</div>
                <div className="text-sm text-muted-foreground">ML Algorithms</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
