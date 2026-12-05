import { httpsUrl } from "./profile";

export type Project = {
  name: string;
  kind: "Collaborative" | "Individual";
  tags: string[];
  description: string;
  contribution?: string;
  repo?: string;
  live?: string;
  icon: "film" | "layers" | "board" | "wallet" | "code" | "chart";
};
const mine = "https://github.com/diassabit1/";
export const projects: Project[] = [
  {
    name: "KinoAlem",
    kind: "Collaborative",
    tags: ["JavaScript", "Bootstrap", "jQuery", "REST API", "HTML", "CSS"],
    description:
      "A movie discovery site with a searchable catalog and personal watchlist.",
    contribution:
      "I built the Movie class and interactive catalog, including search, filters, sorting and responsive styling.",
    repo: "https://github.com/bakdauletbegaliev/KinoAlem",
    live: "https://bakdauletbegaliev.github.io/KinoAlem/",
    icon: "film",
  },
  {
    name: "Restaurant Ordering System",
    kind: "Collaborative",
    tags: ["Java", "Design patterns"],
    description:
      "A console ordering system built around Factory Method, Decorator, Strategy, Observer, Facade and Builder.",
    contribution:
      "My work covers discount strategies, order notifications, checkout calculations and Facade integration.",
    repo: "https://github.com/bakdauletbegaliev/Restaurant-Ordering-System",
    icon: "layers",
  },
  {
    name: "TaskFlow",
    kind: "Individual",
    tags: ["TypeScript", "React", "Next.js", "Firebase"],
    description:
      "A personal task board with a keyboard-accessible Kanban view, local demo and workload analytics.",
    repo: httpsUrl(process.env.NEXT_PUBLIC_TASKFLOW_REPO),
    live: httpsUrl(process.env.NEXT_PUBLIC_TASKFLOW_URL),
    icon: "board",
  },
  {
    name: "SubFlow",
    kind: "Individual",
    tags: [
      "TypeScript",
      "React",
      "Next.js",
      "Firebase",
      "Stripe",
      "Trigger.dev",
    ],
    description:
      "A subscription ledger with currency-aware spending, renewal reminders and a separate sandbox billing flow.",
    repo: httpsUrl(process.env.NEXT_PUBLIC_SUBFLOW_REPO),
    live: httpsUrl(process.env.NEXT_PUBLIC_SUBFLOW_URL),
    icon: "wallet",
  },
  {
    name: "Personal Finance Tracker",
    kind: "Collaborative",
    tags: ["Python", "JSON"],
    description:
      "A shared Python project for recording and storing personal transactions.",
    contribution:
      "I implemented the JSON persistence layer in data_service.py, including transaction serialization and loading.",
    repo: "https://github.com/Nurlan-byte/personal-finance-tracker",
    icon: "wallet",
  },
  {
    name: "Cinema Ticket Booking System",
    kind: "Individual",
    tags: ["Java", "Design patterns"],
    description:
      "A cinema reservation workflow with a Facade coordinating booking operations.",
    repo: mine + "cinema-ticket-booking-facade",
    icon: "film",
  },
  {
    name: "Java Data Structures",
    kind: "Individual",
    tags: ["Java", "Algorithms"],
    description:
      "Implementations, tests and performance analysis of fundamental data structures.",
    repo: mine + "java-data-structures",
    icon: "layers",
  },
  {
    name: "Sorting Algorithms Benchmark",
    kind: "Individual",
    tags: ["Java", "Algorithms", "JUnit"],
    description:
      "Sorting and selection algorithms compared through benchmark runs and automated tests.",
    repo: mine + "sorting-algorithms-benchmark",
    icon: "chart",
  },
  {
    name: "String Algorithms Benchmark",
    kind: "Individual",
    tags: ["Java", "Python", "Algorithms"],
    description:
      "String processing, dynamic programming and performance analysis.",
    repo: mine + "string-algorithms-benchmark",
    icon: "code",
  },
  {
    name: "Graph Algorithms",
    kind: "Individual",
    tags: ["Java", "Algorithms"],
    description:
      "Graph algorithm implementations and analysis of their behavior.",
    repo: mine + "graph-algorithms",
    icon: "chart",
  },
  {
    name: "Filesystem Visitor Pattern",
    kind: "Individual",
    tags: ["Java", "Design patterns"],
    description:
      "Java file system operations modeled with double dispatch and the Visitor pattern.",
    repo: mine + "filesystem-visitor-pattern",
    icon: "code",
  },
];
export const filters = [
  "All",
  "Java",
  "JavaScript",
  "TypeScript",
  "Python",
  "Algorithms",
];
export function filterProjects(tag: string) {
  return projects.filter((p) => tag === "All" || p.tags.includes(tag));
}
