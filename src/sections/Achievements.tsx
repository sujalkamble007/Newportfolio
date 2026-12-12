import { ArrowUpRight, Award, Trophy } from "lucide-react";
import { Shell, SectionHeader } from "@/components/Layout";
import { CompetitiveIcon } from "@/components/CompetitiveIcon";
import { site } from "@/config/site";

export function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-14">
      <div id="recognition" className="scroll-mt-14">
        <SectionHeader
          title="Achievements"
          aside={
            <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">
              ( competitive · awards · certs )
            </span>
          }
        />

        {/* Competitive Programming */}
        <Shell className="px-6 py-4 sm:px-8 sm:py-5">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-lg tracking-wide text-[var(--fg)]">
              Competitive Programming
            </h3>
            <span className="font-mono text-[10.5px] text-[var(--soft)]">
              {site.competitive.length} profiles
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)]">
            {site.competitive.map(({ platform, value, detail, href, note }) => (
              <a
                key={platform + detail}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-[var(--card)] p-3.5 sm:p-4 transition-colors duration-200 hover:bg-[var(--chip)] focus-visible:outline-offset-[-3px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)] group-hover:text-[var(--fg)] transition-colors">
                    <span className="grid size-6 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] group-hover:text-[var(--fg)] transition-colors">
                      <CompetitiveIcon platform={platform} className="size-3" />
                    </span>
                    {platform}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                  />
                </div>

                <div className="mt-2.5 flex items-baseline justify-between gap-3">
                  <span className="font-serif text-2xl sm:text-3xl tracking-tight tabular-nums text-[var(--fg)]">
                    {value}
                  </span>
                  <span className="text-right text-[11.5px] font-medium text-[var(--muted)]">
                    {detail}
                  </span>
                </div>

                <div className="mt-1.5 border-t border-dashed border-[var(--line)] pt-1.5 font-mono text-[10.5px] text-[var(--soft)]">
                  {note}
                </div>
              </a>
            ))}
          </div>
        </Shell>

        {/* Awards & Rankings */}
        <Shell className="border-t border-[var(--line)] px-6 py-4 sm:px-8 sm:py-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)]">
              <Trophy size={13} aria-hidden />
            </span>
            <h3 className="font-serif text-lg tracking-wide text-[var(--fg)]">
              Awards &amp; Rankings
            </h3>
          </div>

          <ul className="divide-y divide-[var(--line)] overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)]">
            {site.education.recognition.map((achievement, idx) => (
              <li
                key={achievement}
                className="flex items-baseline gap-3.5 px-3.5 py-2.5 sm:px-4 text-[13px] leading-snug text-[var(--muted)]"
              >
                <span className="font-mono text-[10.5px] text-[var(--soft)] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[var(--fg)]/90">{achievement}</span>
              </li>
            ))}
          </ul>
        </Shell>

        {/* Certifications */}
        <Shell className="border-t border-[var(--line)] px-6 py-4 sm:px-8 sm:py-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)]">
              <Award size={13} aria-hidden />
            </span>
            <h3 className="font-serif text-lg tracking-wide text-[var(--fg)]">
              Certifications
            </h3>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)]">
            {site.education.certifications.map((course) => (
              <li
                key={course}
                className="flex items-center gap-2.5 bg-[var(--card)] px-3.5 py-2.5 font-mono text-[11.5px] text-[var(--muted)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--soft)] shrink-0" />
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </Shell>
      </div>
    </section>
  );
}
