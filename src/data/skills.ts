export interface SkillGroup {
  category: string;
  icon: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    icon: "code",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C/C++", "SQL", "HTML/CSS", "Bash"],
  },
  {
    category: "Backend & Systems",
    icon: "server",
    items: ["FastAPI", "Node.js", "gRPC", "REST APIs", "Linux", "Raw Sockets", "Multithreading"],
  },
  {
    category: "Cloud & Infrastructure",
    icon: "cloud",
    items: ["AWS", "Docker", "Kubernetes", "EKS", "Git", "CI/CD", "Vercel"],
  },
  {
    category: "Data & Messaging",
    icon: "database",
    items: ["MySQL", "MongoDB", "Redis", "Kafka", "PostgreSQL"],
  },
  {
    category: "AI & ML",
    icon: "cpu",
    items: ["LangGraph", "RAG", "LLM APIs", "Function Calling", "Prompt Engineering", "scikit-learn"],
  },
  {
    category: "Observability & Testing",
    icon: "activity",
    items: ["Apache SkyWalking", "JMeter", "Distributed Tracing", "Load Testing"],
  },
];
