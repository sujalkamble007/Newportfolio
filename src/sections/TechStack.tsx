import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site, skillGroups } from "@/config/site";
import { Icon } from "@iconify/react";

const SKILL_ICONS: Record<string, string> = {
  TypeScript: "logos:typescript-icon",
  JavaScript: "logos:javascript",
  React: "logos:react",
  "Next.js": "logos:nextjs-icon",
  "Node.js": "logos:nodejs-icon",
  "Express.js": "logos:express",
  "Tailwind CSS": "logos:tailwindcss-icon",
  HTML: "logos:html-5",
  CSS: "logos:css-3",
  PostgreSQL: "logos:postgresql",
  MongoDB: "logos:mongodb-icon",
  // OpenAPI: "lucide:book-open",
  Qdrant: "lucide:database",
  "REST APIs": "lucide:cpu",
  JWT: "logos:jwt-icon",
  Git: "logos:git-icon",
  GitHub: "logos:github-icon",
  Postman: "logos:postman-icon",
  Python: "logos:python",
  Java: "logos:java",
  SQL: "lucide:database",
  "Spring Boot": "logos:spring-icon",
  FastAPI: "logos:fastapi-icon",
  MySQL: "logos:mysql",
  Redis: "logos:redis",
  DynamoDB: "logos:aws-dynamodb",
  AWS: "logos:aws",
  Docker: "logos:docker-icon",
  Jenkins: "logos:jenkins",
  Linux: "logos:linux-tux",
  JUnit: "devicon:junit",
  Selenium: "logos:selenium",
};

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  if (!site.skills.length) return null;

  const categories = ["All", ...Object.keys(skillGroups)];

  const filteredSkills = activeCategory === "All"
    ? site.skills
    : skillGroups[activeCategory];

  return (
    <div id="skills">
      <SectionHeader
        title="Tech Stack"
        aside={
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md px-2 sm:px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[var(--fg)] text-[var(--bg)] font-semibold"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        }
      />
      <Shell className="px-6 py-6 sm:px-8">
        {/* Skill Items Grid */}
        <motion.div layout className="flex flex-wrap gap-2.5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const iconName = SKILL_ICONS[skill] || "lucide:code-2";
              return (
                <motion.span
                  key={skill}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2, type: "spring", stiffness: 300, damping: 25 }}
                  className="flex cursor-default items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 font-mono text-[12px] text-[var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] shadow-xs group"
                >
                  <Icon
                    icon={iconName}
                    width={16}
                    height={16}
                    className="size-4 shrink-0 transition-colors group-hover:filter group-hover:brightness-110"
                  />
                  {skill}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Shell>
    </div>
  );
}

export default TechStack;
