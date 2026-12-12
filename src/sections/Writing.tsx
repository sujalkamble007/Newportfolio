import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Shell, SectionHeader, GapBand } from "@/components/Layout";
import { MediumIcon } from "@/components/icons";
import { site } from "@/config/site";

export function Writing({ standalone = false }: { standalone?: boolean }) {
  const articles = standalone ? site.articles : site.articles.slice(0, 4);
  const mediumLabel = site.mediumUrl
    ? site.mediumUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
    : "";

  const headerAside = site.mediumUrl ? (
    <a
      href={site.mediumUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
    >
      <MediumIcon className="size-3.5" />
      <span>{mediumLabel}</span>
      <ArrowUpRight size={14} />
    </a>
  ) : undefined;

  return (
    <section id="writing" className="scroll-mt-14">
      {standalone ? (
        <Shell className="px-6 pt-12 pb-6 sm:px-8 flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-serif text-5xl">Writing</h1>
          {headerAside}
        </Shell>
      ) : (
        <SectionHeader title="Writing" aside={headerAside} />
      )}

      {articles.length === 0 ? (
        <Shell className="flex items-center gap-3 px-6 py-7 sm:px-8 text-sm text-[var(--muted)]">
          <BookOpen size={18} aria-hidden />
          <p>{site.writingNotice}</p>
        </Shell>
      ) : (
        <>
          <Shell className="divide-y divide-[var(--line)]">
            {articles.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 sm:grid-cols-[110px_1fr_auto] items-baseline gap-2 sm:gap-6 px-6 py-6 sm:px-8 transition-colors hover:bg-[var(--hover)]"
              >
                <span className="font-mono text-xs text-[var(--soft)] shrink-0">
                  {article.date}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-xl sm:text-[22px] leading-snug text-[var(--fg)] group-hover:underline">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] line-clamp-2">
                    {article.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--soft)] shrink-0 sm:justify-end">
                  <span>{article.readTime}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]"
                  />
                </span>
              </a>
            ))}
          </Shell>
          {!standalone && (
            <div className="relative w-full border-t border-[var(--line)] bg-stripes">
              <Shell className="flex justify-center py-6 bg-[var(--bg)]/60">
                <Link
                  to="/writing"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--fg)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-transform hover:scale-[1.02]"
                >
                  <span>Read all articles</span>
                  <ArrowRight size={15} />
                </Link>
              </Shell>
            </div>
          )}
          {standalone && <GapBand />}
        </>
      )}
    </section>
  );
}
