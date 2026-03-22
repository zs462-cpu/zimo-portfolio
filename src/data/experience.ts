export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    company: "Shoptaki",
    role: "Software Engineer Intern",
    period: "2024",
    location: "Remote",
    bullets: [
      "Built a reliable UDP-based transport protocol on Linux using C and raw sockets, improving congestion control, reducing latency, and increasing throughput for high-frequency data transfer.",
      "Engineered a distributed synchronization service in Python and gRPC, coordinating blockchain consensus nodes and AI inference engines across 500+ nodes with heartbeat-based fault detection and automatic failover.",
      "Built a real-time network traffic analysis tool in Java using multithreading and packet capture libraries, enabling live monitoring and anomaly detection across distributed infrastructure.",
    ],
    tags: ["C", "Python", "gRPC", "Java", "Distributed Systems", "Linux"],
  },
  {
    company: "iFlytek",
    role: "Software Engineer Intern",
    period: "2023",
    location: "Hefei, China",
    bullets: [
      "Built an LLM-powered knowledge Q&A system using RAG and function calling, significantly improving response accuracy and reliability for enterprise knowledge retrieval workloads.",
      "Integrated Redis caching to reduce redundant LLM inference calls, cutting average response latency and lowering compute costs.",
      "Instrumented the service with Apache SkyWalking for distributed tracing and observability; load tested endpoints with JMeter to identify and resolve bottlenecks under concurrent traffic.",
    ],
    tags: ["Python", "LLM", "RAG", "Redis", "FastAPI", "SkyWalking"],
  },
  {
    company: "Qingdao LEIWANGDA Yacht Co.",
    role: "Software Engineer Intern",
    period: "2023",
    location: "Qingdao, China",
    bullets: [
      "Led a 3-engineer team to design, build, and deploy a full-scale ERP system with a React + TypeScript frontend and Node.js + MySQL backend.",
      "Designed a normalized relational schema spanning 30+ tables and optimized critical queries using EXPLAIN and profiling, achieving measurable reductions in database latency.",
      "Built a Kafka-based inventory event pipeline with real-time low-stock notifications, and deployed the system on AWS for production use.",
    ],
    tags: ["React", "TypeScript", "Node.js", "MySQL", "Kafka", "AWS"],
  },
];
