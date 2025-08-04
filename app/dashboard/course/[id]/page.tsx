"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Circle, FileQuestion, ArrowLeft } from "lucide-react"
import Link from "next/link"

const courseData = {
  id: 1,
  title: "React Fundamentals",
  description: "Learn the basics of React including components, props, and state management.",
  instructor: "Sarah Johnson",
  totalLessons: 12,
  completedLessons: 9,
  progress: 75,
  lessons: [
    { id: 1, title: "Introduction to React", duration: "15 min", completed: true, hasQuiz: false },
    { id: 2, title: "Setting up Development Environment", duration: "20 min", completed: true, hasQuiz: false },
    { id: 3, title: "Your First React Component", duration: "25 min", completed: true, hasQuiz: true },
    { id: 4, title: "Understanding JSX", duration: "18 min", completed: true, hasQuiz: true },
    { id: 5, title: "Props and Component Communication", duration: "30 min", completed: true, hasQuiz: true },
    { id: 6, title: "State Management with useState", duration: "35 min", completed: true, hasQuiz: true },
    { id: 7, title: "Event Handling in React", duration: "22 min", completed: true, hasQuiz: false },
    { id: 8, title: "Conditional Rendering", duration: "28 min", completed: true, hasQuiz: true },
    { id: 9, title: "Lists and Keys", duration: "26 min", completed: true, hasQuiz: true },
    { id: 10, title: "useEffect Hook", duration: "40 min", completed: false, hasQuiz: true },
    { id: 11, title: "Custom Hooks", duration: "35 min", completed: false, hasQuiz: true },
    { id: 12, title: "Final Project", duration: "60 min", completed: false, hasQuiz: false },
  ],
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const [currentLesson, setCurrentLesson] = useState(courseData.lessons[9]) // Current lesson (useEffect Hook)
  const [completedLessons, setCompletedLessons] = useState(
    new Set(courseData.lessons.filter((l) => l.completed).map((l) => l.id)),
  )

  const markAsComplete = () => {
    setCompletedLessons((prev) => new Set([...prev, currentLesson.id]))
  }

  const isLessonCompleted = (lessonId: number) => completedLessons.has(lessonId)

  return (
    <div className="p-6">
      <div className="flex items-center space-x-4 mb-6">
        <SidebarTrigger />
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Video Player and Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Course Header */}
          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-gray-900">{courseData.title}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>Instructor: {courseData.instructor}</span>
              <span>•</span>
              <span>
                {courseData.completedLessons}/{courseData.totalLessons} lessons completed
              </span>
            </div>
            <Progress value={courseData.progress} className="h-2" />
          </div>

          {/* Video Player */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
                <video className="w-full h-full object-cover" controls poster="/placeholder.svg?height=400&width=700">
                  <source src="#" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </CardContent>
          </Card>

          {/* Current Lesson Info */}
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{currentLesson.title}</CardTitle>
                <Badge variant="secondary">{currentLesson.duration}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                In this lesson, you'll learn about the useEffect hook, one of the most important hooks in React. We'll
                cover how to use it for side effects, data fetching, and cleanup operations.
              </p>

              <div className="flex items-center space-x-4">
                <Button
                  onClick={markAsComplete}
                  disabled={isLessonCompleted(currentLesson.id)}
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                >
                  {isLessonCompleted(currentLesson.id) ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4 mr-2" />
                      Mark as Complete
                    </>
                  )}
                </Button>

                {currentLesson.hasQuiz && (
                  <Link href={`/dashboard/quiz/${currentLesson.id}`}>
                    <Button variant="outline" className="bg-white/50">
                      <FileQuestion className="w-4 h-4 mr-2" />
                      Take Quiz
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Lessons Sidebar */}
        <div className="lg:col-span-1">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm sticky top-6">
            <CardHeader>
              <CardTitle className="text-lg">Course Content</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-96 overflow-y-auto">
                {courseData.lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`w-full text-left p-4 border-b border-gray-100 hover:bg-blue-50/50 transition-colors ${
                      currentLesson.id === lesson.id ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-1">
                        {isLessonCompleted(lesson.id) ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center">
                            <span className="text-xs text-gray-500">{index + 1}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">{lesson.title}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs text-gray-500">{lesson.duration}</span>
                          {lesson.hasQuiz && (
                            <Badge variant="outline" className="text-xs">
                              Quiz
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
