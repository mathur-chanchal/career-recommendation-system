"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Brain, Target, Zap, Activity } from "lucide-react"

export function MLVisualization() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const mlSteps = [
    {
      name: "Data Preprocessing",
      description: "Normalizing skills and encoding categorical variables",
      icon: Activity,
      duration: 800,
    },
    {
      name: "Feature Engineering",
      description: "Creating skill vectors and interest clusters",
      icon: Target,
      duration: 1000,
    },
    {
      name: "Similarity Calculation",
      description: "Computing cosine similarity between user and careers",
      icon: Brain,
      duration: 700,
    },
    {
      name: "Neural Scoring",
      description: "Applying weighted neural network for final scores",
      icon: Zap,
      duration: 500,
    },
  ]

  useEffect(() => {
    const totalDuration = mlSteps.reduce((sum, step) => sum + step.duration, 0)
    let elapsed = 0

    const interval = setInterval(() => {
      elapsed += 50
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100)
      setProgress(newProgress)

      // Update current step
      let cumulativeDuration = 0
      for (let i = 0; i < mlSteps.length; i++) {
        cumulativeDuration += mlSteps[i].duration
        if (elapsed <= cumulativeDuration) {
          setCurrentStep(i)
          break
        }
      }

      if (elapsed >= totalDuration) {
        clearInterval(interval)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Brain className="h-6 w-6 text-primary animate-pulse" />
            ML Analysis in Progress
          </CardTitle>
          <CardDescription>Our machine learning algorithms are analyzing your profile</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* ML Steps */}
          <div className="space-y-4">
            {mlSteps.map((step, index) => (
              <div
                key={index}
                className={`flex items-center space-x-4 p-3 rounded-lg border transition-all ${
                  index === currentStep
                    ? "bg-primary/10 border-primary"
                    : index < currentStep
                      ? "bg-muted border-muted-foreground/20"
                      : "border-muted-foreground/10"
                }`}
              >
                <div
                  className={`p-2 rounded-full ${
                    index === currentStep
                      ? "bg-primary text-primary-foreground"
                      : index < currentStep
                        ? "bg-muted-foreground text-background"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  <step.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{step.name}</div>
                  <div className="text-sm text-muted-foreground">{step.description}</div>
                </div>
                {index < currentStep && (
                  <Badge variant="secondary" className="bg-primary/20 text-primary">
                    Complete
                  </Badge>
                )}
                {index === currentStep && (
                  <Badge variant="default" className="animate-pulse">
                    Processing
                  </Badge>
                )}
              </div>
            ))}
          </div>

          {/* Algorithm Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <Card className="bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Algorithms Used</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Cosine Similarity</span>
                  <Badge variant="outline" size="sm">
                    Skills
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>K-Means Clustering</span>
                  <Badge variant="outline" size="sm">
                    Interests
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Neural Scoring</span>
                  <Badge variant="outline" size="sm">
                    Final Rank
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-muted/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Data Points</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Career Database</span>
                  <Badge variant="outline" size="sm">
                    8 Careers
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Skill Categories</span>
                  <Badge variant="outline" size="sm">
                    24 Skills
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Interest Areas</span>
                  <Badge variant="outline" size="sm">
                    12 Areas
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
