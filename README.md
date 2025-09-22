# LearnFlow

LearnFlow is a web application designed to facilitate interactive learning and progress tracking. It provides a chat interface, a dashboard, roadmap visualisation, and progress tracking features to enhance the learning experience.

## Features

- **Chat Interface**: Engage in interactive conversations.
- **Dashboard**: Overview of learning progress and key metrics.
- **Roadmap View**: Visualise learning paths and milestones.
- **Progress Tracker**: Monitor and track individual learning progress.
- **UI Components**: Built with a rich set of UI components from Radix UI and other libraries for a modern and responsive design.

## Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **Vite**: A fast build tool that provides an extremely fast development experience.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
- **Radix UI**: A collection of unstyled, accessible UI components for building high-quality design systems.
- **Recharts**: A composable charting library built with React and D3.
- **Lucide React**: A beautiful & consistent icon toolkit.
- **Sonner**: An opinionated toast component for React.
- **React Hook Form**: Performant, flexible and extensible forms with easy-to-use validation.
- **Next.js Themes**: Theme management for Next.js applications.

## Project Structure

The project is structured as a typical React application with a `src` directory containing components, styles, and main application files.

```
.
├── public/
├── src/
│   ├── components/
│   │   ├── ChatInterface.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Landing.tsx
│   │   ├── ProgressTracker.tsx
│   │   ├── RoadmapView.tsx
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   └── ui/ (Radix UI and custom UI components)
│   ├── guidelines/
│   │   └── Guidelines.md
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/arhamgarg/learnflow.git
    cd learnflow
    ```
2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```

### Running the Development Server

To start the development server:

```bash
npm run dev
# or
yarn dev
```

Open your browser and navigate to `http://localhost:5173` (or the port indicated in your terminal).

### Building for Production

To build the application for production:

```bash
npm run build
# or
yarn build
```

This will create a `dist` directory with the production-ready build.
