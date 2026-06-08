export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: string;
  liveDemo?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "nexrate",
    name: "NexRate Platform",
    description:
      "A premium crypto and gift card exchange platform supporting secure transactions, live price rates, and a smooth user dashboard.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Node.js"],
    image: "/images/projects/nexrate-dashboard.png",
    liveDemo: "https://nexrate.app",
    github: "https://github.com/Leogabson/nexrate",
  },
  {
    id: "task-manager-api",
    name: "Task-Manager-API",
    description:
      "A secure and robust task manager REST API written in Go, implementing JWT user authentication, task status tracking, and PostgreSQL database integration.",
    technologies: ["Go", "REST API", "JWT", "PostgreSQL", "Clean Architecture"],
    image: "/images/projects/task-manager-go.png",
    github: "https://github.com/Leogabson/Task-Manager-API",
  },
  {
    id: "remwork",
    name: "REMWORK Platform",
    description:
      "A modern remote work platform that aggregates global employment opportunities and filters developers jobs with custom keyword search.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "/images/projects/remwork-platform.png",
    github: "https://github.com/Leogabson/REMWORK",
  },
  {
    id: "solvigil",
    name: "solvigil Scanner",
    description:
      "An automated CLI tool and security scanner that audits Solidity smart contracts for potential security vulnerabilities and exploits.",
    technologies: ["TypeScript", "Solidity", "Node.js", "AST Parsing"],
    image: "/images/projects/solvigil-scanner.png",
    github: "https://github.com/Leogabson/solvigil",
  },
  {
    id: "crypto-tracker",
    name: "Crypto-Portfolio-Tracker",
    description:
      "A client-side portfolio tracker providing real-time crypto price feeds, asset allocation charts, and historical performance tracking using the Coingecko API.",
    technologies: ["JavaScript", "Tailwind CSS", "CoinGecko API", "Chart.js"],
    image: "/images/projects/crypto-tracker.png",
    github: "https://github.com/Leogabson/Crypto-Portfolio-Tracker",
  },
];

export default projects;

