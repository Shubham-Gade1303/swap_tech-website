import {
  siReact,
  siNextdotjs,
  siTypescript,
  siTailwindcss,
  siSpringboot,
  siMysql,
  siGit,
  siDocker,
  siClaude,
  siGithub,
  siPython,
  siPostgresql,
  siAngular,
  siDotnet,
  siFlutter,
  siApachekafka,
  siSwift,
  siC,
  siCplusplus,
  siDart,
  type SimpleIcon,
} from "simple-icons";

type Group =
  "Web & mobile" | "Languages" | "Data & backend" | "Developer tools" | "AI";
export type Technology = {
  name: string;
  group: Group;
  icon: SimpleIcon | "bot" | "/java.svg" | "/openai.svg";
};
// Java from Devicon (MIT), OpenAI from Simple Icons 13.21.0 (CC0).
export const technologies: Technology[] = [
  { name: "React", group: "Web & mobile", icon: siReact },
  { name: "Next.js", group: "Web & mobile", icon: siNextdotjs },
  { name: "Java", group: "Languages", icon: "/java.svg" },
  { name: "ChatGPT", group: "AI", icon: "/openai.svg" },
  { name: "Claude", group: "AI", icon: siClaude },
  { name: "Spring Boot", group: "Data & backend", icon: siSpringboot },
  { name: "GitHub", group: "Developer tools", icon: siGithub },
  { name: "Python", group: "Languages", icon: siPython },
  { name: "Agentic AI", group: "AI", icon: "bot" },
  { name: "PostgreSQL", group: "Data & backend", icon: siPostgresql },
  { name: "Angular", group: "Web & mobile", icon: siAngular },
  { name: ".NET", group: "Data & backend", icon: siDotnet },
  { name: "Flutter", group: "Web & mobile", icon: siFlutter },
  { name: "Apache Kafka", group: "Data & backend", icon: siApachekafka },
  { name: "Swift", group: "Languages", icon: siSwift },
  { name: "Docker", group: "Developer tools", icon: siDocker },
  { name: "C", group: "Languages", icon: siC },
  { name: "C++", group: "Languages", icon: siCplusplus },
  { name: "Dart", group: "Languages", icon: siDart },
  { name: "TypeScript", group: "Languages", icon: siTypescript },
  { name: "MySQL", group: "Data & backend", icon: siMysql },
  { name: "Git", group: "Developer tools", icon: siGit },
  { name: "Tailwind CSS", group: "Web & mobile", icon: siTailwindcss },
];
const outerCount = Math.round((technologies.length * 14) / 23);
export const rings = [
  technologies.slice(0, outerCount),
  technologies.slice(outerCount),
];
