import { SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Clock, Users, Star, Play } from "lucide-react"
import Link from "next/link"

const allCourses = [
  {
    id: 1,
    title: "React Fundamentals",
    description: "Learn the basics of React including components, props, and state management.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 75,
    totalLessons: 12,
    completedLessons: 9,
    duration: "8 hours",
    instructor: "Sarah Johnson",
    rating: 4.8,
    students: 1234,
    level: "Beginner",
    enrolled: true,
  },
  {
    id: 2,
    title: "JavaScript ES6+",
    description: "Master modern JavaScript features and best practices for web development.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 45,
    totalLessons: 15,
    completedLessons: 7,
    duration: "10 hours",
    instructor: "Mike Chen",
    rating: 4.9,
    students: 2156,
    level: "Intermediate",
    enrolled: true,
  },
  {
    id: 3,
    title: "CSS Grid & Flexbox",
    description: "Create responsive layouts with modern CSS Grid and Flexbox techniques.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 90,
    totalLessons: 8,
    completedLessons: 7,
    duration: "6 hours",
    instructor: "Emma Davis",
    rating: 4.7,
    students: 987,
    level: "Beginner",
    enrolled: true,
  },
  {
    id: 4,
    title: "Node.js Backend Development",
    description: "Build scalable backend applications with Node.js and Express.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 20,
    totalLessons: 20,
    completedLessons: 4,
    duration: "15 hours",
    instructor: "David Wilson",
    rating: 4.6,
    students: 1567,
    level: "Advanced",
    enrolled: true,
  },
  {
    id: 5,
    title: "Python for Beginners",
    description: "Start your programming journey with Python fundamentals and practical projects.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 0,
    totalLessons: 18,
    completedLessons: 0,
    duration: "12 hours",
    instructor: "Lisa Anderson",
    rating: 4.8,
    students: 3421,
    level: "Beginner",
    enrolled: false,
  },
  {
    id: 6,
    title: "Advanced React Patterns",
    description: "Learn advanced React patterns, hooks, and performance optimization techniques.",
    thumbnail: "/placeholder.svg?height=200&width=300",
    progress: 0,
    totalLessons: 14,
    completedLessons: 0,
    duration: "11 hours",
    instructor: "Sarah Johnson",
    rating: 4.9,
    students: 876,
    level: "Advanced",
    enrolled: false,
  },
]

export default function CoursesPage() {
  const enrolledCourses = allCourses.filter((course) => course.enrolled)
  const availableCourses = allCourses.filter((course) => !course.enrolled)

  return (
    <div className="p-6">
      <div className="flex items-center space-x-4 mb-8">
        <SidebarTrigger />
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-600">Continue learning and discover new courses</p>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Enrolled Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {enrolledCourses.map((course) => (
            <Card
              key={course.id}
              className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Link href={`/dashboard/course/${course.id}`}>
                    <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                      <Play className="w-4 h-4 mr-2" />
                      Continue
                    </Button>
                  </Link>
                </div>
                <Badge className="absolute top-3 left-3 bg-blue-500">{course.level}</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-1">{course.title}</CardTitle>
                <CardDescription className="text-sm text-gray-600 line-clamp-2">{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>
                    {course.completedLessons}/{course.totalLessons} lessons
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>by {course.instructor}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span>{course.rating}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Available Courses */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Discover New Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {availableCourses.map((course) => (
            <Card
              key={course.id}
              className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-shadow group"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={course.thumbnail || "/placeholder.svg"}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button size="sm" className="bg-white/90 text-gray-900 hover:bg-white">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Enroll Now
                  </Button>
                </div>
                <Badge className="absolute top-3 left-3 bg-green-500">{course.level}</Badge>
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-1">{course.title}</CardTitle>
                <CardDescription className="text-sm text-gray-600 line-clamp-2">{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 space-y-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{course.totalLessons} lessons</span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>by {course.instructor}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                    <span>{course.rating}</span>
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-1" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
