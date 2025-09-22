import {
  ArrowLeft,
  BookOpen,
  Copy,
  ExternalLink,
  Paperclip,
  RotateCcw,
  Send,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Screen } from "../App";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface ChatInterfaceProps {
  onNavigate: (screen: Screen) => void;
}

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  attachedNode?: string;
  citations?: Citation[];
}

interface Citation {
  id: string;
  title: string;
  url: string;
  type: "documentation" | "video" | "article";
}

const mockCitations: Citation[] = [
  {
    id: "1",
    title: "React Official Documentation - Components",
    url: "https://reactjs.org/docs/components-and-props.html",
    type: "documentation",
  },
  {
    id: "2",
    title: "MDN Web Docs - JavaScript Functions",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions",
    type: "documentation",
  },
];

const initialMessages: Message[] = [
  {
    id: "1",
    type: "assistant",
    content:
      "Hello! I'm your AI learning assistant. I can help you understand concepts, answer questions about your roadmap, and provide summaries of resources. What would you like to learn about today?",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: "2",
    type: "user",
    content: "Can you explain React components and how props work?",
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: "3",
    type: "assistant",
    content:
      'Great question! React components are reusable pieces of UI that can accept inputs called "props" (short for properties).\n\n**What are React Components?**\nComponents are like JavaScript functions that return JSX (HTML-like syntax). They help you break down your UI into smaller, manageable pieces.\n\n**How Props Work:**\n1. **Passing Props**: You pass data from a parent component to a child component\n2. **Receiving Props**: The child component receives these as parameters\n3. **Using Props**: You can use props to customize how the component renders\n\n**Simple Example:**\n```jsx\n// Parent Component\nfunction App() {\n  return <Greeting name="John" age={25} />;\n}\n\n// Child Component\nfunction Greeting(props) {\n  return <h1>Hello {props.name}, you are {props.age} years old!</h1>;\n}\n```\n\nProps make components flexible and reusable - the same `Greeting` component can display different names and ages based on what props you pass to it!',
    timestamp: new Date(Date.now() - 180000),
    citations: mockCitations,
  },
  {
    id: "4",
    type: "user",
    content:
      "That's helpful! Can you show me more advanced patterns with props?",
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: "5",
    type: "assistant",
    content:
      'Absolutely! Here are some advanced prop patterns you should know:\n\n**1. Destructuring Props**\n```jsx\n// Instead of props.name, props.age\nfunction Greeting({ name, age, isStudent = false }) {\n  return (\n    <div>\n      <h1>Hello {name}!</h1>\n      {isStudent && <Badge>Student</Badge>}\n    </div>\n  );\n}\n```\n\n**2. Props with Children**\n```jsx\nfunction Card({ title, children }) {\n  return (\n    <div className="card">\n      <h2>{title}</h2>\n      <div className="content">\n        {children}\n      </div>\n    </div>\n  );\n}\n\n// Usage\n<Card title="My Card">\n  <p>This content goes inside!</p>\n  <Button>Click me</Button>\n</Card>\n```\n\n**3. Function Props (Event Handlers)**\n```jsx\nfunction Button({ onClick, children }) {\n  return (\n    <button onClick={onClick}>\n      {children}\n    </button>\n  );\n}\n\n// Usage\n<Button onClick={() => alert(\'Clicked!\')}>\n  Click me\n</Button>\n```\n\nThese patterns make your components much more flexible and reusable!',
    timestamp: new Date(Date.now() - 60000),
    citations: [mockCitations[0]],
  },
];

export function ChatInterface({ onNavigate }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: generateMockResponse(inputValue),
        timestamp: new Date(),
        citations: Math.random() > 0.5 ? [mockCitations[0]] : undefined,
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const generateMockResponse = (input: string): string => {
    const responses = [
      "That's a great question! Let me break that down for you...",
      "I can help you with that. Here's what you need to know:",
      "Excellent topic to explore! Let me explain this concept:",
      "That's an important concept in web development. Here's how it works:",
    ];

    const randomResponse =
      responses[Math.floor(Math.random() * responses.length)];
    return `${randomResponse}\n\nBased on your current roadmap progress and the resources you're studying, I'd recommend focusing on the practical applications first. Would you like me to suggest some hands-on exercises or explain any specific part in more detail?`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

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
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">AI</span>
                </div>
                <div>
                  <h1 className="text-xl font-semibold">
                    AI Learning Assistant
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Ask questions, get summaries, and learn faster
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Online
              </Badge>
              <Button variant="ghost" size="sm">
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-4 ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.type === "assistant" && (
                <Avatar className="w-8 h-8 mt-1">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                    <span className="text-white text-xs font-medium">AI</span>
                  </div>
                </Avatar>
              )}

              <div
                className={`flex-1 max-w-3xl ${
                  message.type === "user" ? "flex justify-end" : ""
                }`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 ${
                    message.type === "user"
                      ? "bg-blue-500 text-white ml-12"
                      : "bg-card border border-border"
                  }`}
                >
                  <div className="prose prose-sm max-w-none">
                    {message.content.split("\n").map((line, index) => {
                      if (line.startsWith("```")) {
                        return null; // Handle code blocks separately if needed
                      }
                      if (line.startsWith("**") && line.endsWith("**")) {
                        return (
                          <p
                            key={index}
                            className="font-semibold mb-2 mt-3 first:mt-0"
                          >
                            {line.slice(2, -2)}
                          </p>
                        );
                      }
                      if (line.includes("```jsx")) {
                        const nextLines = message.content
                          .split("\n")
                          .slice(index + 1);
                        const codeEndIndex = nextLines.findIndex((l) =>
                          l.includes("```")
                        );
                        const codeLines = nextLines.slice(0, codeEndIndex);
                        return (
                          <pre
                            key={index}
                            className="bg-gray-100 p-3 rounded-lg text-sm overflow-x-auto my-3"
                          >
                            <code>{codeLines.join("\n")}</code>
                          </pre>
                        );
                      }
                      return line ? (
                        <p
                          key={index}
                          className="mb-2 last:mb-0 leading-relaxed"
                        >
                          {line}
                        </p>
                      ) : (
                        <br key={index} />
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2">
                    <span className="text-xs opacity-70">
                      {formatTimestamp(message.timestamp)}
                    </span>

                    {message.type === "assistant" && (
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(message.content)}
                          className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0 opacity-70 hover:opacity-100"
                        >
                          <ThumbsDown className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {message.citations && message.citations.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-border/50">
                      <p className="text-xs font-medium mb-2 opacity-70">
                        Sources:
                      </p>
                      <div className="space-y-2">
                        {message.citations.map((citation) => (
                          <a
                            key={citation.id}
                            href={citation.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 rounded-lg bg-background/50 hover:bg-background transition-colors group"
                          >
                            <BookOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm flex-1 group-hover:text-primary">
                              {citation.title}
                            </span>
                            <ExternalLink className="w-3 h-3 text-muted-foreground" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {message.type === "user" && (
                <Avatar className="w-8 h-8 mt-1">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 justify-start">
              <Avatar className="w-8 h-8 mt-1">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">AI</span>
                </div>
              </Avatar>
              <div className="bg-card border border-border rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    AI is thinking...
                  </span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-border bg-card p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-3">
              <div className="flex-1 relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask a question about your learning path..."
                  className="w-full px-4 py-3 pr-12 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                  disabled={isLoading}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => {
                    /* Handle attachment */
                  }}
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="px-6"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span>Press Enter to send, Shift + Enter for new line</span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs">
                <BookOpen className="w-3 h-3 mr-1" />
                Attach Roadmap Node
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
