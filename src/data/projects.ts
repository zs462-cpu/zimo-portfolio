export interface Project {
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "AutoML Platform",
    summary:
      "An end-to-end automated machine learning platform that orchestrates the full ML pipeline — from data preprocessing to model selection and comparison — using LLM-driven decision-making.",
    bullets: [
      "Orchestrated multi-step ML workflows with LangGraph, enabling dynamic pipeline branching based on dataset characteristics.",
      "Built a FastAPI backend exposing real-time progress tracking via streaming endpoints, integrated with an LLM for automated feature engineering and model selection.",
      "Designed a model comparison dashboard surfacing accuracy, latency, and explainability metrics side-by-side.",
    ],
    tags: ["Python", "LangGraph", "FastAPI", "LLM", "ML"],
    github: "https://github.com/zimosi", // TODO: update with real link
  },
  {
    title: "Photo Sharing Social Platform",
    summary:
      "A scalable Instagram-style social application with concurrent-safe post creation, follow graphs, and media storage — deployed on AWS EKS.",
    bullets: [
      "Deployed on AWS EKS with containerized microservices, handling concurrent writes using MongoDB atomic operations and application-level locking to prevent race conditions.",
      "Built user authentication, follow/feed graph, image upload pipeline, and activity feeds with eventual consistency guarantees.",
      "Stress-tested under concurrent load to validate correctness of concurrency-safe operations.",
    ],
    tags: ["Python", "MongoDB", "AWS EKS", "Docker", "Kubernetes"],
    github: "https://github.com/zimosi", // TODO: update with real link
  },
];
