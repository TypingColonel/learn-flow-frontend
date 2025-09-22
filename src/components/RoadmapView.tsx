import {
  ArrowLeft,
  BookOpen,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  PlayCircle,
  Star,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";
import type { Screen } from "../App";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";

interface RoadmapViewProps {
  onNavigate: (screen: Screen) => void;
  roadmapId: string | null;
}

interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  status: "completed" | "current" | "locked" | "available";
  position: { x: number; y: number };
  connections: string[];
  estimatedTime: string;
  resources: Resource[];
}

interface Resource {
  id: string;
  title: string;
  type: "documentation" | "video" | "article" | "github";
  tldr: string;
  url: string;
  duration?: string;
  rating: number;
}

const mockRoadmapData = {
  title: "Frontend Developer Path",
  description:
    "Master modern frontend development with React, TypeScript, and Next.js",
  totalNodes: 24,
  completedNodes: 8,
  estimatedTime: "12 weeks",
  nodes: [
    {
      id: "1",
      title: "HTML Fundamentals",
      description: "Learn the building blocks of web development",
      status: "completed" as const,
      position: { x: 100, y: 100 },
      connections: ["2", "3"],
      estimatedTime: "1 week",
      resources: [
        {
          id: "1",
          title: "MDN HTML Basics",
          type: "documentation" as const,
          tldr: "Complete guide to HTML elements, attributes, and semantic structure",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
          rating: 4.8,
        },
        {
          id: "2",
          title: "HTML Crash Course",
          type: "video" as const,
          tldr: "Learn HTML in 60 minutes with practical examples",
          url: "https://youtube.com/watch?v=example",
          duration: "60 min",
          rating: 4.6,
        },
      ],
    },
    {
      id: "2",
      title: "CSS Styling",
      description: "Master CSS for beautiful and responsive designs",
      status: "completed" as const,
      position: { x: 300, y: 80 },
      connections: ["4", "5"],
      estimatedTime: "2 weeks",
      resources: [
        {
          id: "3",
          title: "CSS Complete Guide",
          type: "documentation" as const,
          tldr: "Everything about CSS selectors, properties, and layout techniques",
          url: "https://css-tricks.com/almanac/",
          rating: 4.9,
        },
        {
          id: "4",
          title: "Flexbox Guide",
          type: "article" as const,
          tldr: "Complete guide to CSS Flexbox with interactive examples",
          url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
          rating: 4.7,
        },
      ],
    },
    {
      id: "3",
      title: "JavaScript Basics",
      description: "Programming fundamentals and DOM manipulation",
      status: "current" as const,
      position: { x: 300, y: 200 },
      connections: ["6"],
      estimatedTime: "3 weeks",
      resources: [
        {
          id: "5",
          title: "JavaScript.info",
          type: "documentation" as const,
          tldr: "Modern JavaScript tutorial covering all language features",
          url: "https://javascript.info/",
          rating: 4.9,
        },
        {
          id: "6",
          title: "JS DOM Manipulation",
          type: "video" as const,
          tldr: "Learn to interact with HTML elements using JavaScript",
          url: "https://youtube.com/watch?v=example2",
          duration: "45 min",
          rating: 4.5,
        },
      ],
    },
    {
      id: "4",
      title: "Responsive Design",
      description: "Create websites that work on all devices",
      status: "available" as const,
      position: { x: 500, y: 60 },
      connections: ["7"],
      estimatedTime: "1.5 weeks",
      resources: [
        {
          id: "7",
          title: "Responsive Web Design",
          type: "article" as const,
          tldr: "Best practices for mobile-first responsive design",
          url: "https://web.dev/responsive-web-design-basics/",
          rating: 4.6,
        },
      ],
    },
    {
      id: "5",
      title: "CSS Grid",
      description: "Advanced layout with CSS Grid",
      status: "available" as const,
      position: { x: 500, y: 140 },
      connections: ["7"],
      estimatedTime: "1 week",
      resources: [
        {
          id: "8",
          title: "CSS Grid Guide",
          type: "documentation" as const,
          tldr: "Complete guide to CSS Grid layout system",
          url: "https://css-tricks.com/snippets/css/complete-guide-grid/",
          rating: 4.8,
        },
      ],
    },
    {
      id: "6",
      title: "ES6+ Features",
      description: "Modern JavaScript features and syntax",
      status: "locked" as const,
      position: { x: 500, y: 220 },
      connections: ["8"],
      estimatedTime: "2 weeks",
      resources: [],
    },
    {
      id: "7",
      title: "React Fundamentals",
      description: "Component-based UI development",
      status: "locked" as const,
      position: { x: 700, y: 100 },
      connections: ["9"],
      estimatedTime: "3 weeks",
      resources: [],
    },
    {
      id: "8",
      title: "TypeScript",
      description: "Static typing for JavaScript",
      status: "locked" as const,
      position: { x: 700, y: 200 },
      connections: ["9"],
      estimatedTime: "2 weeks",
      resources: [],
    },
    {
      id: "9",
      title: "Next.js",
      description: "Full-stack React framework",
      status: "locked" as const,
      position: { x: 900, y: 150 },
      connections: [],
      estimatedTime: "2 weeks",
      resources: [],
    },
  ],
};

export function RoadmapView({ onNavigate, roadmapId }: RoadmapViewProps) {
  const [selectedNode, setSelectedNode] = useState<RoadmapNode>(
    mockRoadmapData.nodes[2]
  ); // Default to current node
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    foundations: true,
    styling: true,
    javascript: true,
  });

  const roadmapOutline = [
    {
      id: "foundations",
      title: "Web Foundations",
      nodes: ["1"],
    },
    {
      id: "styling",
      title: "Styling & Layout",
      nodes: ["2", "4", "5"],
    },
    {
      id: "javascript",
      title: "JavaScript",
      nodes: ["3", "6"],
    },
    {
      id: "frameworks",
      title: "Modern Frameworks",
      nodes: ["7", "8", "9"],
    },
  ];

  const getNodeStatusIcon = (status: RoadmapNode["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "current":
        return <PlayCircle className="w-4 h-4 text-blue-500" />;
      case "available":
        return <Circle className="w-4 h-4 text-orange-500" />;
      case "locked":
        return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getNodeStatusColor = (status: RoadmapNode["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 border-green-300 text-green-800";
      case "current":
        return "bg-blue-100 border-blue-300 text-blue-800 ring-2 ring-blue-200";
      case "available":
        return "bg-orange-100 border-orange-300 text-orange-800";
      case "locked":
        return "bg-gray-100 border-gray-300 text-gray-500";
    }
  };

  const getResourceIcon = (type: Resource["type"]) => {
    switch (type) {
      case "documentation":
        return <BookOpen className="w-4 h-4" />;
      case "video":
        return <Video className="w-4 h-4" />;
      case "article":
        return <FileText className="w-4 h-4" />;
      case "github":
        return <FileText className="w-4 h-4" />;
    }
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Left Panel - Roadmap Outline */}
      <div className="w-80 bg-card border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("dashboard")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div>
            <h2 className="font-semibold text-lg mb-1">
              {mockRoadmapData.title}
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              {mockRoadmapData.description}
            </p>
            <div className="flex justify-between text-sm mb-2">
              <span>Progress</span>
              <span>
                {Math.round(
                  (mockRoadmapData.completedNodes /
                    mockRoadmapData.totalNodes) *
                    100
                )}
                %
              </span>
            </div>
            <Progress
              value={
                (mockRoadmapData.completedNodes / mockRoadmapData.totalNodes) *
                100
              }
              className="h-2"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4">
          <div className="space-y-4">
            {roadmapOutline.map((section) => (
              <div key={section.id}>
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center gap-2 w-full text-left font-medium mb-2 hover:text-primary transition-colors"
                >
                  {expandedSections[section.id] ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                  {section.title}
                </button>

                {expandedSections[section.id] && (
                  <div className="ml-6 space-y-2">
                    {section.nodes.map((nodeId) => {
                      const node = mockRoadmapData.nodes.find(
                        (n) => n.id === nodeId
                      );
                      if (!node) return null;

                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedNode(node)}
                          className={`flex items-center gap-3 p-2 rounded-lg w-full text-left transition-colors ${
                            selectedNode.id === node.id
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-accent"
                          }`}
                        >
                          {getNodeStatusIcon(node.status)}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium truncate">
                              {node.title}
                            </div>
                            <div className="text-xs opacity-70">
                              {node.estimatedTime}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center Panel - Interactive Mindmap */}
      <div className="flex-1 relative overflow-hidden bg-gray-50">
        <div className="absolute inset-0 overflow-auto">
          <div
            className="relative w-full h-full"
            style={{ minWidth: "1200px", minHeight: "800px" }}
          >
            {/* Connection Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{ zIndex: 1 }}
            >
              {mockRoadmapData.nodes.map((node) =>
                node.connections.map((connId) => {
                  const targetNode = mockRoadmapData.nodes.find(
                    (n) => n.id === connId
                  );
                  if (!targetNode) return null;

                  return (
                    <line
                      key={`${node.id}-${connId}`}
                      x1={node.position.x + 60}
                      y1={node.position.y + 30}
                      x2={targetNode.position.x + 60}
                      y2={targetNode.position.y + 30}
                      stroke="#e5e7eb"
                      strokeWidth="2"
                      markerEnd="url(#arrowhead)"
                    />
                  );
                })
              )}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#e5e7eb" />
                </marker>
              </defs>
            </svg>

            {/* Nodes */}
            {mockRoadmapData.nodes.map((node) => (
              <div
                key={node.id}
                className={`absolute w-32 h-20 rounded-xl border-2 cursor-pointer transition-all hover:scale-105 ${getNodeStatusColor(
                  node.status
                )} ${
                  selectedNode.id === node.id ? "ring-4 ring-blue-200" : ""
                }`}
                style={{
                  left: node.position.x,
                  top: node.position.y,
                  zIndex: selectedNode.id === node.id ? 10 : 2,
                }}
                onClick={() => setSelectedNode(node)}
              >
                <div className="p-3 h-full flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    {getNodeStatusIcon(node.status)}
                    {node.status === "current" && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-medium truncate">
                      {node.title}
                    </div>
                    <div className="text-xs opacity-70">
                      {node.estimatedTime}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border p-2 space-y-2">
          <Button variant="outline" size="sm">
            +
          </Button>
          <Button variant="outline" size="sm">
            -
          </Button>
          <Button variant="outline" size="sm">
            ⌂
          </Button>
        </div>
      </div>

      {/* Right Panel - Node Details */}
      <div className="w-96 bg-card border-l border-border flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-start gap-3 mb-4">
            {getNodeStatusIcon(selectedNode.status)}
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-1">
                {selectedNode.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {selectedNode.description}
              </p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedNode.estimatedTime}
                </div>
                <Badge variant="outline">{selectedNode.status}</Badge>
              </div>
            </div>
          </div>

          {selectedNode.status === "current" && (
            <Button className="w-full mb-4">
              <PlayCircle className="w-4 h-4 mr-2" />
              Continue Learning
            </Button>
          )}

          {selectedNode.status === "available" && (
            <Button className="w-full mb-4">Start Module</Button>
          )}

          {selectedNode.status === "completed" && (
            <Button variant="outline" className="w-full mb-4">
              <CheckCircle className="w-4 h-4 mr-2" />
              Review Content
            </Button>
          )}
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-4">Learning Resources</h4>
              <div className="space-y-4">
                {selectedNode.resources.length > 0 ? (
                  selectedNode.resources.map((resource) => (
                    <Card key={resource.id} className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          {getResourceIcon(resource.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h5 className="font-medium text-sm mb-1 truncate">
                            {resource.title}
                          </h5>
                          <p className="text-xs text-muted-foreground mb-2 leading-relaxed">
                            {resource.tldr}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                            {resource.duration && (
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {resource.duration}
                              </div>
                            )}
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              {resource.rating}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                            >
                              <Eye className="w-3 h-3 mr-1" />
                              View Summary
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs"
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              Open Resource
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">
                      Resources will be available when you unlock this module
                    </p>
                  </div>
                )}
              </div>
            </div>

            {selectedNode.resources.length > 0 && (
              <div>
                <Separator className="mb-4" />
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => onNavigate("chat")}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Ask AI Assistant
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
