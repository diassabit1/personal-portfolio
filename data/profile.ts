export function httpsUrl(value?: string) {
  if (!value) return undefined;
  try {
    const u = new URL(value);
    return u.protocol === "https:" && !u.username && !u.password
      ? u.href
      : undefined;
  } catch {
    return undefined;
  }
}
export const profile = {
  name: "Dias Sabit",
  role: "Software Engineering Student",
  group: "SE-2526",
  university: "Astana IT University",
  degree: "Bachelor’s Degree in Software Engineering",
  year: "Second-year student",
  location: "Astana, Kazakhstan",
  github: "https://github.com/diassabit1",
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.NEXT_PUBLIC_EMAIL ?? "")
    ? process.env.NEXT_PUBLIC_EMAIL
    : undefined,
  telegram: httpsUrl(process.env.NEXT_PUBLIC_TELEGRAM_URL),
  linkedin: httpsUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  photo: /^\/[\w/-]+\.(png|webp|jpe?g)$/i.test(
    process.env.NEXT_PUBLIC_PHOTO_PATH ?? "",
  )
    ? process.env.NEXT_PUBLIC_PHOTO_PATH
    : undefined,
};
export const skills = [
  ["Programming languages", "Java · Python · JavaScript · TypeScript"],
  [
    "Frontend development",
    "React · Next.js · HTML5 · CSS3 · Bootstrap · jQuery",
  ],
  ["Backend and data", "Node.js · REST APIs · JSON persistence"],
  [
    "Software engineering",
    "Object-oriented design · Design patterns · Data structures and algorithms",
  ],
  ["Development tools", "Git · GitHub · Maven · JUnit"],
  ["AI-assisted development", "Codex · Claude Code · ChatGPT"],
] as const;
export const navigation = [
  ["Projects", "projects"],
  ["About", "about"],
  ["Learning goals", "learning"],
  ["Contact", "contact"],
] as const;
