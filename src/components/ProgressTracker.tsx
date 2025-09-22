import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Flame,
  Star,
  Target,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import type { Screen } from "../App";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";

interface ProgressTrackerProps {
  onNavigate: (screen: Screen) => void;
}

interface StreakData {
  date: string;
  hasActivity: boolean;
  activityCount: number;
}

interface RoadmapProgress {
  id: string;
  title: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  estimatedCompletion: string;
  category: string;
}

interface UpcomingTask {
  id: string;
  title: string;
  type: "study" | "project" | "review";
  dueDate: Date;
  roadmapTitle: string;
  priority: "high" | "medium" | "low";
}

const mockStreakData: StreakData[] = (() => {
  const data = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split("T")[0],
      hasActivity: Math.random() > 0.3,
      activityCount: Math.floor(Math.random() * 5) + 1,
    });
  }
  return data;
})();

const mockRoadmapProgress: RoadmapProgress[] = [
  {
    id: "1",
    title: "Frontend Developer Path",
    progress: 65,
    totalModules: 24,
    completedModules: 16,
    estimatedCompletion: "Dec 15, 2024",
    category: "Frontend",
  },
  {
    id: "2",
    title: "Full Stack JavaScript",
    progress: 23,
    totalModules: 32,
    completedModules: 7,
    estimatedCompletion: "Feb 28, 2025",
    category: "Full Stack",
  },
  {
    id: "5",
    title: "Mobile App Development",
    progress: 45,
    totalModules: 20,
    completedModules: 9,
    estimatedCompletion: "Jan 20, 2025",
    category: "Mobile",
  },
];

const mockUpcomingTasks: UpcomingTask[] = [
  {
    id: "1",
    title: "Complete React Hooks Module",
    type: "study",
    dueDate: new Date(Date.now() + 86400000), // Tomorrow
    roadmapTitle: "Frontend Developer Path",
    priority: "high",
  },
  {
    id: "2",
    title: "Build Portfolio Project",
    type: "project",
    dueDate: new Date(Date.now() + 259200000), // 3 days
    roadmapTitle: "Frontend Developer Path",
    priority: "medium",
  },
  {
    id: "3",
    title: "Review JavaScript Fundamentals",
    type: "review",
    dueDate: new Date(Date.now() + 432000000), // 5 days
    roadmapTitle: "Full Stack JavaScript",
    priority: "low",
  },
  {
    id: "4",
    title: "TypeScript Deep Dive",
    type: "study",
    dueDate: new Date(Date.now() + 604800000), // 1 week
    roadmapTitle: "Frontend Developer Path",
    priority: "medium",
  },
];

const achievements = [
  {
    id: "1",
    title: "7-Day Streak",
    description: "Learned for 7 consecutive days",
    icon: Flame,
    earned: true,
    earnedDate: "Nov 15, 2024",
  },
  {
    id: "2",
    title: "First Module Complete",
    description: "Completed your first learning module",
    icon: CheckCircle2,
    earned: true,
    earnedDate: "Nov 8, 2024",
  },
  {
    id: "3",
    title: "Quick Learner",
    description: "Complete 5 modules in one week",
    icon: TrendingUp,
    earned: true,
    earnedDate: "Nov 20, 2024",
  },
  {
    id: "4",
    title: "30-Day Streak",
    description: "Learn for 30 consecutive days",
    icon: Star,
    earned: false,
  },
];

export function ProgressTracker({ onNavigate }: ProgressTrackerProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [selectedView, setSelectedView] = useState<
    "overview" | "calendar" | "achievements"
  >("overview");

  const getCurrentStreak = () => {
    let streak = 0;
    for (let i = mockStreakData.length - 1; i >= 0; i--) {
      if (mockStreakData[i].hasActivity) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  };

  const getTotalStudyTime = () => {
    return mockStreakData
      .filter((day) => day.hasActivity)
      .reduce((total, day) => total + day.activityCount, 0);
  };

  const formatTaskDueDate = (date: Date) => {
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays < 7) return `${diffDays} days`;
    return date.toLocaleDateString();
  };

  const getPriorityColor = (priority: UpcomingTask["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
    }
  };

  const getTaskTypeIcon = (type: UpcomingTask["type"]) => {
    switch (type) {
      case "study":
        return BookOpen;
      case "project":
        return Target;
      case "review":
        return BarChart3;
    }
  };

  const renderCalendarView = () => {
    const weeks = [];
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 29);

    for (let week = 0; week < 5; week++) {
      const weekDays = [];
      for (let day = 0; day < 7; day++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + week * 7 + day);
        const dateString = currentDate.toISOString().split("T")[0];
        const dayData = mockStreakData.find((d) => d.date === dateString);

        if (currentDate <= new Date()) {
          weekDays.push(
            <div
              key={dateString}
              className={`w-3 h-3 rounded-sm ${
                dayData?.hasActivity
                  ? `bg-green-500 opacity-${Math.min(
                      dayData.activityCount * 20 + 20,
                      100
                    )}`
                  : "bg-gray-200"
              }`}
              title={`${currentDate.toDateString()}${
                dayData?.hasActivity
                  ? ` - ${dayData.activityCount} activities`
                  : " - No activity"
              }`}
            />
          );
        } else {
          weekDays.push(<div key={dateString} className="w-3 h-3" />);
        }
      }
      weeks.push(
        <div key={week} className="flex gap-1">
          {weekDays}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="font-semibold mb-4">
            Learning Activity (Last 30 Days)
          </h3>
          <div className="space-y-1">{weeks}</div>
          <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
            <span>Less</span>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gray-200 rounded-sm"></div>
              <div className="w-3 h-3 bg-green-200 rounded-sm"></div>
              <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
              <div className="w-3 h-3 bg-green-600 rounded-sm"></div>
              <div className="w-3 h-3 bg-green-800 rounded-sm"></div>
            </div>
            <span>More</span>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold mb-4">Detailed Calendar</h3>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border"
          />
        </Card>
      </div>
    );
  };

  const renderAchievements = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`p-4 rounded-xl border-2 transition-all ${
                achievement.earned
                  ? "bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200"
                  : "bg-gray-50 border-gray-200 opacity-60"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    achievement.earned ? "bg-yellow-100" : "bg-gray-100"
                  }`}
                >
                  <achievement.icon
                    className={`w-5 h-5 ${
                      achievement.earned ? "text-yellow-600" : "text-gray-400"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm mb-1">
                    {achievement.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    {achievement.description}
                  </p>
                  {achievement.earned && (
                    <Badge
                      variant="outline"
                      className="bg-yellow-50 text-yellow-700 border-yellow-200 text-xs"
                    >
                      Earned {achievement.earnedDate}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Flame className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{getCurrentStreak()}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{getTotalStudyTime()}h</div>
              <div className="text-sm text-muted-foreground">Total Time</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {mockRoadmapProgress.reduce(
                  (sum, r) => sum + r.completedModules,
                  0
                )}
              </div>
              <div className="text-sm text-muted-foreground">Modules Done</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">
                {achievements.filter((a) => a.earned).length}
              </div>
              <div className="text-sm text-muted-foreground">Achievements</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Roadmap Progress */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Roadmap Progress</h3>
        <div className="space-y-4">
          {mockRoadmapProgress.map((roadmap) => (
            <div key={roadmap.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">{roadmap.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {roadmap.completedModules} of {roadmap.totalModules} modules
                    • Est. completion: {roadmap.estimatedCompletion}
                  </p>
                </div>
                <Badge variant="outline">{roadmap.category}</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{roadmap.progress}%</span>
                </div>
                <Progress value={roadmap.progress} className="h-2" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Upcoming Tasks */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Upcoming Tasks</h3>
        <div className="space-y-3">
          {mockUpcomingTasks.slice(0, 5).map((task) => {
            const TaskIcon = getTaskTypeIcon(task.type);
            return (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 rounded-lg border"
              >
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                  <TaskIcon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate">{task.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {task.roadmapTitle} • Due {formatTaskDueDate(task.dueDate)}
                  </p>
                </div>
                <Badge
                  className={getPriorityColor(task.priority)}
                  variant="outline"
                >
                  {task.priority}
                </Badge>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate("dashboard")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Progress Tracker</h1>
                <p className="text-muted-foreground">
                  Track your learning journey and achievements
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={selectedView === "overview" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedView("overview")}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Overview
              </Button>
              <Button
                variant={selectedView === "calendar" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedView("calendar")}
              >
                <CalendarIcon className="w-4 h-4 mr-2" />
                Calendar
              </Button>
              <Button
                variant={
                  selectedView === "achievements" ? "default" : "outline"
                }
                size="sm"
                onClick={() => setSelectedView("achievements")}
              >
                <Award className="w-4 h-4 mr-2" />
                Achievements
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          {selectedView === "overview" && renderOverview()}
          {selectedView === "calendar" && renderCalendarView()}
          {selectedView === "achievements" && renderAchievements()}
        </main>
      </div>
    </div>
  );
}
