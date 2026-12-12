import { Link } from "react-router-dom";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Shell, SectionHeader } from "@/components/Layout";
import { site, type Job } from "@/config/site";

function Role({ job, detailed }: { job: Job; detailed: boolean }) {
  return (
    <article id={job.id} className="scroll-mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="font-semibold text-[16px]">{job.role}</h3>
        <span className="font-mono text-[11px] text-[var(--muted)]">{job.period}</span>
      </div>
      <p className="mt-1 text-sm">{job.company} <span className="text-[var(--muted)]">· {job.location}</span></p>
      <ul className="my-3 flex flex-wrap gap-1.5">
        {job.technologies.map((t) => (
          <li key={t} className="rounded bg-[var(--chip)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--muted)] border border-[var(--line)]">
            {t}
          </li>
        ))}
      </ul>
      <p className="text-[13.5px] leading-relaxed text-[var(--muted)]">{job.blurb}</p>
      {detailed ? (
        <ul className="mt-2 space-y-2 text-[13.5px] leading-relaxed text-[var(--muted)]">
          {job.responsibilities.map((text) => (
            <li className="flex gap-2" key={text}><span aria-hidden>▹</span>{text}</li>
          ))}
        </ul>
      ) : (
        <Link to={`/experience#${job.id}`} aria-label={`View details at ${job.company}`}
          className="mt-3 inline-flex items-center gap-1 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]">
          View details <ArrowUpRight size={13} />
        </Link>
      )}
    </article>
  );
}

export function Experience({ isDetailed = false }: { isDetailed?: boolean }) {
  const [current, ...internships] = site.experience;
  return (
    <section id="experience" className="scroll-mt-14">
      <SectionHeader title="Experience" />
      <Shell className="px-6 py-6 sm:px-8">
        <Role job={current} detailed={isDetailed} />
      </Shell>
      <Shell className="border-t border-[var(--line)] px-6 py-6 sm:px-8">
        <h3 id="internships" className="scroll-mt-14 mb-4 font-serif text-[22px] tracking-wide">Internships</h3>
        <div className={isDetailed ? "grid gap-5" : "grid gap-4 md:grid-cols-2"}>
          {internships.map((job) => (
            <div key={job.id} className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
              <Role job={job} detailed={isDetailed} />
            </div>
          ))}
        </div>
        <div id="education" className="scroll-mt-14 mt-5 flex items-start gap-3 rounded-lg border border-[var(--line)] px-4 py-3 text-[12px] text-[var(--muted)] leading-relaxed">
          <GraduationCap size={16} className="mt-0.5 shrink-0" />
          <div className="space-y-1">
            <p className="font-semibold text-[var(--fg)]">{site.education.degree} · {site.education.period}</p>
            <p>{site.education.college} · {site.education.distinction}</p>
            <p>{site.education.leadership}</p>
            {isDetailed ? (
              site.education.schooling.map((school) => <p key={school}>{school}</p>)
            ) : (
              <Link to="/experience#recognition" className="inline-flex items-center gap-1 font-mono hover:text-[var(--fg)]">
                Awards &amp; certifications <ArrowUpRight size={13} />
              </Link>
            )}
          </div>
        </div>
      </Shell>
    </section>
  );
}
