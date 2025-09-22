import { useState } from "react";
import { ChatInterface } from "./components/ChatInterface";
import { Dashboard } from "./components/Dashboard";
import { Landing } from "./components/Landing";
import { ProgressTracker } from "./components/ProgressTracker";
import { RoadmapView } from "./components/RoadmapView";

export type Screen = "landing" | "dashboard" | "roadmap" | "chat" | "progress";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string | null>(
    null
  );

  const handleNavigate = (screen: Screen, roadmapId?: string) => {
    setCurrentScreen(screen);
    if (roadmapId) {
      setSelectedRoadmapId(roadmapId);
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "landing":
        return <Landing onNavigate={handleNavigate} />;
      case "dashboard":
        return <Dashboard onNavigate={handleNavigate} />;
      case "roadmap":
        return (
          <RoadmapView
            onNavigate={handleNavigate}
            roadmapId={selectedRoadmapId}
          />
        );
      case "chat":
        return <ChatInterface onNavigate={handleNavigate} />;
      case "progress":
        return <ProgressTracker onNavigate={handleNavigate} />;
      default:
        return <Landing onNavigate={handleNavigate} />;
    }
  };

  return <div className="min-h-screen bg-background">{renderScreen()}</div>;
}
