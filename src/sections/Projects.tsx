import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { ProjectCard } from "./ProjectCard";
import { Search, X } from "lucide-react";

const tabs = ["All", "Frontend", "Backend", "GenAI", "Fullstack"] as const;

export function Projects({ isSearchable = false }: { isSearchable?: boolean }) {
  const [tab, setTab] = useState<typeof tabs[number]>("All");
  const [params, setParams] = useSearchParams();
  const query = isSearchable ? params.get("search") ?? "" : "";
  const term = query.trim().toLowerCase();
  const displayedProjects = site.projects.filter((p) => {
    const matches = tab === "All" || (tab === "GenAI"
      ? p.track.includes(tab)
      : p.categories?.includes(tab));
    return matches && [p.title, p.blurb, p.track, ...p.stack].some((v) => v.toLowerCase().includes(term));
  });

  // A project picked in the command palette should appear even after filtering.
  useEffect(() => {
    if (site.projects.some((p) => p.title === query)) setTab("All");
  }, [query]);

  return (
    <section id="projects" className="scroll-mt-14">
      <SectionHeader title="Projects" aside={
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1">
          {tabs.map((item) => (
            <button key={item} type="button" aria-pressed={tab === item} onClick={() => setTab(item)}
              className={`rounded-md px-2 sm:px-3 py-1 text-[11px] font-medium transition-colors ${tab === item
                ? "bg-[var(--fg)] text-[var(--bg)] font-semibold"
                : "text-[var(--muted)] hover:text-[var(--fg)]"}`}>
              {item}
            </button>
          ))}
        </div>
      } />
      <Shell className="px-6 py-6 sm:px-8">
        <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{site.projectIntro}</p>
        {isSearchable && (
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              aria-label="Search projects and technologies"
              placeholder="Search projects, technologies..."
              value={query}
              onChange={(e) => setParams(e.target.value ? { search: e.target.value } : {}, { replace: true })}
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] py-2 pl-9 pr-9 text-[13px] text-[var(--fg)] placeholder:text-[var(--muted)]"
            />
            {query && (
              <button onClick={() => setParams({}, { replace: true })} aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--fg)]">
                <X size={16} />
              </button>
            )}
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence>
            {displayedProjects.map((p, idx) => (
              <motion.div key={p.title} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.25, ease: "easeOut" }}>
                <ProjectCard project={p} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {!displayedProjects.length && (
          <div role="status" className="py-12 text-center text-[var(--muted)] text-[13.5px] font-mono">
            No projects match your current filter.
          </div>
        )}
      </Shell>
    </section>
  );
}
