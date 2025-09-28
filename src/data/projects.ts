export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: string;
  liveDemo?: string;
  github?: string;
}

export const projects = [
  {
    name: "NexRate Platform",
    description:
      "A crypto and gift card exchange platform with secure transactions and a smooth dashboard experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind", "MongoDB"],
    image: "/images/projects/nexrate-dashboard.png",
    liveDemo: "https://nexrate.vercel.app", // placeholder
    github: "https://github.com/leogabson/nexrate-landing",
  },
  {
    name: "E-Commerce Dashboard",
    description:
      "Admin dashboard for managing products, orders, and analytics with role-based authentication.",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    image: "/images/projects/ecommerce-dashboard.png",
    github: "https://github.com/leogabson/ecommerce-dashboard",
  },
  {
    name: "Task Manager",
    description:
      "A task management app with drag-and-drop Kanban board and real-time updates.",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    image: "/images/projects/task-management.png",
    liveDemo: "https://taskmanager.app",
    github: "https://github.com/leogabson/task-manager",
  },
  {
    name: "Weather App",
    description:
      "Weather forecast application with geolocation and dynamic background visuals.",
    technologies: ["React", "API Integration", "Tailwind"],
    image: "/images/projects/weather-app.png",
    github: "https://github.com/leogabson/weather-app",
  },
];

export default projects;
