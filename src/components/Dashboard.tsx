import {
  BarChart3,
  BookOpen,
  Clock,
  Menu,
  MessageSquare,
  Play,
  Search,
  Settings,
  Star,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import type { Screen } from "../App";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";

interface DashboardProps {
  onNavigate: (screen: Screen, roadmapId?: string) => void;
}

interface Roadmap {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  progress: number;
  category: string;
  rating: number;
  enrolledCount: number;
  image: string;
}

const mockRoadmaps: Roadmap[] = [
  {
    id: "1",
    title: "Frontend Developer Path",
    description:
      "Master modern frontend development with React, TypeScript, and Next.js",
    difficulty: "Intermediate",
    estimatedTime: "12 weeks",
    progress: 65,
    category: "Frontend",
    rating: 4.8,
    enrolledCount: 1234,
    image:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop",
  },
  {
    id: "2",
    title: "Full Stack JavaScript",
    description: "Complete JavaScript stack with Node.js, Express, and MongoDB",
    difficulty: "Advanced",
    estimatedTime: "16 weeks",
    progress: 23,
    category: "Full Stack",
    rating: 4.9,
    enrolledCount: 892,
    image:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=200&fit=crop",
  },
  {
    id: "3",
    title: "Python for Beginners",
    description:
      "Learn Python from scratch with hands-on projects and exercises",
    difficulty: "Beginner",
    estimatedTime: "8 weeks",
    progress: 0,
    category: "Backend",
    rating: 4.7,
    enrolledCount: 2156,
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=200&fit=crop",
  },
  {
    id: "4",
    title: "DevOps Fundamentals",
    description: "CI/CD, Docker, Kubernetes, and cloud deployment strategies",
    difficulty: "Intermediate",
    estimatedTime: "10 weeks",
    progress: 0,
    category: "DevOps",
    rating: 4.6,
    enrolledCount: 567,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=200&fit=crop",
  },
  {
    id: "5",
    title: "Mobile App Development",
    description: "Build cross-platform mobile apps with React Native",
    difficulty: "Intermediate",
    estimatedTime: "14 weeks",
    progress: 45,
    category: "Mobile",
    rating: 4.5,
    enrolledCount: 743,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=200&fit=crop",
  },
  {
    id: "6",
    title: "Data Science with Python",
    description: "Analytics, machine learning, and data visualization",
    difficulty: "Advanced",
    estimatedTime: "18 weeks",
    progress: 12,
    category: "Data Science",
    rating: 4.8,
    enrolledCount: 1089,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop",
  },
];

export function Dashboard({ onNavigate }: DashboardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Full Stack",
    "Mobile",
    "DevOps",
    "Data Science",
  ];

  const filteredRoadmaps = mockRoadmaps.filter((roadmap) => {
    const matchesCategory =
      selectedCategory === "All" || roadmap.category === selectedCategory;
    const matchesSearch =
      roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      roadmap.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-700 border-green-200";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Advanced":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const sidebarItems = [
    {
      id: "roadmaps",
      icon: BookOpen,
      label: "Roadmaps",
      screen: "dashboard" as Screen,
      active: true,
    },
    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat",
      screen: "chat" as Screen,
    },
    {
      id: "progress",
      icon: BarChart3,
      label: "Progress",
      screen: "progress" as Screen,
    },
    {
      id: "settings",
      icon: Settings,
      label: "Settings",
      screen: "dashboard" as Screen,
    },
  ];

  const Sidebar = () => (
    <div className="w-64 bg-card border-r border-border h-screen flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">John Doe</div>
            <div className="text-sm text-muted-foreground">
              Student Developer
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavigate(item.screen)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-4">
          <h4 className="font-semibold text-sm mb-2">Upgrade to Pro</h4>
          <p className="text-xs text-muted-foreground mb-3">
            Unlock advanced features and personalised learning paths
          </p>
          <Button size="sm" className="w-full">
            Upgrade Now
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 transition-transform`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Learning Dashboard</h1>
                <p className="text-muted-foreground">
                  Continue your learning journey
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search roadmaps..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {/* Category Filter */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">
                    Active Roadmaps
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">68%</div>
                  <div className="text-sm text-muted-foreground">
                    Avg Progress
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">142h</div>
                  <div className="text-sm text-muted-foreground">
                    Time Spent
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                  <Star className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">28</div>
                  <div className="text-sm text-muted-foreground">
                    Certificates
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Roadmaps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRoadmaps.map((roadmap) => (
              <Card
                key={roadmap.id}
                className="overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="relative">
                  <img
                    src={roadmap.image}
                    alt={roadmap.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={getDifficultyColor(roadmap.difficulty)}>
                      {roadmap.difficulty}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                        {roadmap.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {roadmap.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {roadmap.estimatedTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {roadmap.enrolledCount.toLocaleString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        {roadmap.rating}
                      </div>
                    </div>

                    {roadmap.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{roadmap.progress}%</span>
                        </div>
                        <Progress value={roadmap.progress} className="h-2" />
                      </div>
                    )}

                    <Button
                      className="w-full mt-4"
                      variant={roadmap.progress > 0 ? "default" : "outline"}
                      onClick={() => onNavigate("roadmap", roadmap.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {roadmap.progress > 0
                        ? "Continue Learning"
                        : "Start Roadmap"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredRoadmaps.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No roadmaps found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filter
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
