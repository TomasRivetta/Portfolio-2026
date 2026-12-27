export type SkillGroup = {
  key: string;
  items: string[];
};

// Lo que uso todos los días en el trabajo.
export const dailySkills = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Docker",
  "REST APIs",
  "Web Scraping",
  "ETL",
  "OCDS",
  "Git",
];

// Tecnologías con las que también trabajé.
export const skillGroups: SkillGroup[] = [
  { key: "backend", items: ["Django", "Flask", "C#", ".NET", "Windows Forms", "Java", "Spring Boot"] },
  { key: "data", items: ["SQL Server", "MongoDB", "Pandas"] },
  { key: "devops", items: ["GitHub", "Linux", "CI/CD"] },
  { key: "frontend", items: ["React", "Angular", "TypeScript", "Astro", "WordPress", "Tailwind CSS"] },
  { key: "testing", items: ["Pytest", "JUnit", "Mockito"] },
  { key: "tools", items: ["Jira", "ClickUp", "Scrum", "Kanban"] },
];
