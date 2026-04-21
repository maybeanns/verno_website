# Verno Web Dashboard

The official web portal and companion application for the Verno VS Code Extension. It serves as a centralized hub for developers to view usage analytics, manage API credentials, and monitor workspace integrations.

## 🚀 Key Features

### Premium Developer Aesthetic
- **Sleek Dark Mode**: Designed with a `#0a0a0b` deep dark background, accented by glassmorphism and subtle neon gradients (purple & indigo).
- **Responsive Layout**: A seamless, fully responsive Dashboard tailored to elite developer workflows, mirroring tools like Cursor and Supermaven.

### Analytics & Usage 
- **Interactive Charts**: Powered by `recharts`, a dynamic Area Chart maps out daily voice-to-code generations and LLM interactions over the week.
- **Progress Tracking**: Real-time visual tracking of active requests, premium generations limit, and estimated time saved across workspace projects.

### Configuration Hub
- **Extension Key Management**: Automatically handles secure API keys used to authenticate VS Code extensions with this web application. Features built-in copy, regenerate, and visibility toggles.
- **Integration Management**: Live status indicators mapping to 3rd party tools (Atlassian Jira, GitHub) configured via the Verno VS Code Workspace.

## 🛠️ Technology Stack
- **Framework**: Vite + React 19 + TypeScript
- **Styling**: Tailwind CSS v3
- **Components**: `lucide-react` for scalable iconography and `@radix-ui` / Shadcn UI for accessible primitives.
- **Analytics Visualization**: `recharts` for seamless SVG charts.

## 🚦 Getting Started

### Installation
Run the following commands to install dependencies and spin up the development environment:

```bash
# Install packages
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

Then visit `http://localhost:5173/dashboard` to view the newly revamped AI developer portal!
