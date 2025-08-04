"use client"

import { useState } from "react"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, ArrowLeft, RotateCcw } from "lucide-react"
import Link from "next/link"

const quizData = {
  id: 10,
  title: "useEffect Hook Quiz",
  lessonTitle: "useEffect Hook",
  questions: [
    {
      id: 1,
      question: "What is the primary purpose of the useEffect hook in React?",
      options: [
        "To manage component state",
        "To handle side effects in functional components",
        "To create custom hooks",
        "To optimize component rendering",
      ],
      correctAnswer: 1,
      explanation:
        "useEffect is used to handle side effects like data fetching, subscriptions, or manually changing the DOM.",
    },
    {
      id: 2,
      question: "When does useEffect run by default?",
      options: [
        "Only on component mount",
        "Only on component unmount",
        "After every render (mount and update)",
        "Only when state changes",
      ],
      correctAnswer: 2,
      explanation: "By default, useEffect runs after every completed render, both on mount and after updates.",
    },
    {
      id: 3,
      question: "How do you make useEffect run only once (on mount)?",
      options: [
        "useEffect(() => {}, [])",
        "useEffect(() => {}, [state])",
        "useEffect(() => {}, null)",
        "useEffect(() => {}, undefined)",
      ],
      correctAnswer: 0,
      explanation: "Passing an empty dependency array [] makes useEffect run only once after the initial render.",
    },
    {
      id: 4,
      question: "What should the cleanup function in useEffect return?",
      options: ["A promise", "A function or undefined", "A boolean value", "An object"],
      correctAnswer: 1,
      explanation:
        "The cleanup function should return either a function (for cleanup) or undefined. It cannot return a promise.",
    },
    {
      id: 5,
      question: "When is the cleanup function called?",
      options: [
        "Before the component mounts",
        "After every render",
        "Before the component unmounts and before re-running the effect",
        "Only when an error occurs",
      ],
      correctAnswer: 2,
      explanation:
        "The cleanup function runs before the component unmounts and before the effect runs again on subsequent renders.",
    },
  ],
}

export default function QuizPage({ params }: { params: { id: string } }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([])
  const [showResults, setShowResults] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
      setQuizCompleted(true)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correct = 0
    quizData.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++
      }
    })
    return correct
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers([])
    setShowResults(false)
    setQuizCompleted(false)
  }

  const score = calculateScore()
  const percentage = Math.round((score / quizData.questions.length) * 100)

  if (showResults) {
    return (
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <SidebarTrigger />
          <Link href="/dashboard/course/1">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Course
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm mb-6">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">Quiz Results</CardTitle>
              <div className="space-y-4">
                <div className="text-6xl font-bold text-gray-900">{percentage}%</div>
                <div className="text-lg text-gray-600">
                  You scored {score} out of {quizData.questions.length} questions correctly
                </div>
                <Badge variant={percentage >= 70 ? "default" : "destructive"} className="text-lg px-4 py-2">
                  {percentage >= 70 ? "Passed" : "Failed"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="text-center">
              <div className="flex justify-center space-x-4">
                <Button onClick={resetQuiz} variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Retake Quiz
                </Button>
                <Link href="/dashboard/course/1">
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                    Continue Course
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Results */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">Review Your Answers</h3>
            {quizData.questions.map((question, index) => {
              const userAnswer = selectedAnswers[index]
              const isCorrect = userAnswer === question.correctAnswer

              return (
                <Card key={question.id} className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-start space-x-3">
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold text-gray-900">Question {index + 1}</CardTitle>
                        <p className="text-gray-700 mt-2">{question.question}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className={`p-3 rounded-lg border ${
                            optionIndex === question.correctAnswer
                              ? "bg-green-50 border-green-200 text-green-800"
                              : optionIndex === userAnswer && userAnswer !== question.correctAnswer
                                ? "bg-red-50 border-red-200 text-red-800"
                                : "bg-gray-50 border-gray-200 text-gray-700"
                          }`}
                        >
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{String.fromCharCode(65 + optionIndex)}.</span>
                            <span>{option}</span>
                            {optionIndex === question.correctAnswer && (
                              <CheckCircle className="w-4 h-4 text-green-600 ml-auto" />
                            )}
                            {optionIndex === userAnswer && userAnswer !== question.correctAnswer && (
                              <XCircle className="w-4 h-4 text-red-600 ml-auto" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800">
                        <strong>Explanation:</strong> {question.explanation}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  const currentQ = quizData.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizData.questions.length) * 100

  return (
    <div className="p-6">
      <div className="flex items-center space-x-4 mb-6">
        <SidebarTrigger />
        <Link href="/dashboard/course/1">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Course
          </Button>
        </Link>
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Quiz Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{quizData.title}</h1>
          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            <span>
              Question {currentQuestion + 1} of {quizData.questions.length}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-900">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-colors ${
                    selectedAnswers[currentQuestion] === index
                      ? "border-blue-500 bg-blue-50 text-blue-900"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswers[currentQuestion] === index
                          ? "border-blue-500 bg-blue-500 text-white"
                          : "border-gray-300"
                      }`}
                    >
                      <span className="text-sm font-medium">{String.fromCharCode(65 + index)}</span>
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-6">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="bg-white/50"
              >
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion] === undefined}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                {currentQuestion === quizData.questions.length - 1 ? "Submit Quiz" : "Next"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
