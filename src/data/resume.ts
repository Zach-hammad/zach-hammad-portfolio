import { contact } from "@/data/contact";

export interface ResumeExperience {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  stack: string;
  description: string;
}

export const resume = {
  name: "Zacharia Hammad",
  title: "Systems Engineer | From Fragmented Data to Working Systems",
  summary:
    "Systems engineer who models the as-is system from fragmented data, then translates customer and stakeholder needs into measurable requirements and executes the plan to deliver the to-be system.",
  details: ["Washington, DC Area", contact.email],
  skillGroups: [
    {
      label: "Systems Methods",
      items: ["as-is gap analysis", "data modeling (BESSER)", "data verification"],
    },
    {
      label: "Analysis & Languages",
      items: ["Python", "MATLAB", "SQL", "C", "C++", "Rust"],
    },
    {
      label: "Platforms & Data",
      items: ["SolarWinds", "SQL Server", "PostgreSQL", "Neo4j", "Kafka"],
    },
    {
      label: "ML & Inference",
      items: ["YOLO", "ONNX", "NVIDIA DeepStream", "MLflow"],
    },
  ],
  experience: [
    {
      role: "Software Engineer",
      organization: "Visionary Solutions",
      period: "Aug 2025 - Present",
      bullets: [
        "Modeled the as-is SolarWinds and SQL Server system from fragmented data, traced missing readings, and documented gaps in system responsibilities.",
        "Organized a cross-team working group and stakeholder questionnaire to gather needs for the to-be SolarWinds system from IT, Networking, the NOC, and project management.",
        "Translating those needs into a work plan and measurable functional and technical requirements, such as data retention, polling rates, and where in the network to measure.",
        "Built Scout's memory system on a Neo4j knowledge graph, giving the dealership voice agent context from each caller's previous calls, website usage, and chats so every call starts with a warm welcome; deployed to dealerships.",
        "Owned a computer vision product from data sourcing and labeling through YOLO/ONNX model training, MLflow-tracked releases with promotion and rollback, and NVIDIA DeepStream inference to a user-facing app; demoed to stakeholders.",
      ],
    },
    {
      role: "UAS Engineering Co-op",
      organization: "PECO / Exelon",
      period: "Sep 2023 - Mar 2024",
      bullets: [
        "Merged fragmented flight data from DJI, Skydio, and Autel drones into one automated Python report, reducing preparation time from two hours to under 30 minutes.",
      ],
    },
    {
      role: "Engineering Co-op",
      organization: "NAVSEA",
      period: "Sep 2022 - Mar 2023",
      bullets: [
        "Helped build a test and evaluation chamber simulating submarine pressure and air gases, running experiments to determine the best portable gas sensor for the Navy fleet.",
      ],
    },
    {
      role: "Research and Development Co-op",
      organization: "Saint-Gobain",
      period: "Sep 2021 - Mar 2022",
      bullets: [
        "Analyzed materials experiments with Python, MATLAB, and statistics to evaluate a coating dosage space, identifying an alternative process with a potential 50% savings.",
      ],
    },
  ] satisfies ResumeExperience[],
  projects: [
    {
      name: "ML Pothole Detection System",
      stack: "Drexel Senior Design",
      description:
        "Designed and integrated an end-to-end pothole detection system, from edge-device YOLO inference and GPS-tagged capture to a PostgreSQL backend and geospatial dashboard; Drexel Senior Design Championship winner.",
    },
    {
      name: "RISC-V CPU",
      stack: "Drexel Coursework",
      description:
        "Implemented a RISC-V CPU in C, evolving it from single-cycle to fully pipelined with branch prediction, cache management, and out-of-order execution.",
    },
  ] satisfies ResumeProject[],
  education: {
    school: "Drexel University",
    degree: "B.S. Computer Engineering",
    minor: "Minor in Data Science",
    gpa: "3.69",
  },
  certifications: [
    {
      name: "Neo4j Certified Professional",
      period: "Aug 2026",
      credentialUrl:
        "https://graphacademy.neo4j.com/c/d7b365c4-491e-42fa-a23f-d2f623f111a2/",
    },
  ],
} as const;
