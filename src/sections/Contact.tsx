import { Shell, SectionHeader } from "@/components/Layout";
import { site } from "@/config/site";
import { useState } from "react";
import { GitHubIcon, TwitterIcon, LinkedInIcon, MailIcon, FileIcon } from "@/components/icons";
import { CompetitiveIcon } from "@/components/CompetitiveIcon";
import { ArrowUpRight, Copy, Check } from "lucide-react";

const LeetCodeIcon = ({ className }: { className?: string }) => (
  <CompetitiveIcon platform="LeetCode" className={className} />
);
const CodeChefIcon = ({ className }: { className?: string }) => (
  <CompetitiveIcon platform="CodeChef" className={className} />
);
const CodeforcesIcon = ({ className }: { className?: string }) => (
  <CompetitiveIcon platform="Codeforces" className={className} />
);

export function Contact({ detailed = false }: { detailed?: boolean }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  const contactLinks = [
    { label: "GitHub", href: site.socials.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
    { label: "X", href: site.socials.twitter, Icon: TwitterIcon },
    { label: "Mail", href: site.socials.email || `mailto:${site.email}`, Icon: MailIcon },
    { label: "LeetCode", href: site.socials.leetcode, Icon: LeetCodeIcon },
    { label: "Codeforces", href: site.socials.codeforces, Icon: CodeforcesIcon },
    { label: "CodeChef", href: site.socials.codechef, Icon: CodeChefIcon },
    { label: "Resume", href: site.socials.resume || "#", Icon: FileIcon },
  ];

  if (detailed) {
    const profiles = [
      { label: "Message on LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
      { label: "DM on X", href: site.socials.twitter, Icon: TwitterIcon },
      { label: "GitHub", href: site.socials.github, Icon: GitHubIcon },
      { label: "LeetCode", href: site.socials.leetcode, Icon: LeetCodeIcon },
      { label: "Codeforces", href: site.socials.codeforces, Icon: CodeforcesIcon },
      { label: "CodeChef", href: site.socials.codechef, Icon: CodeChefIcon },
      { label: "Resume", href: site.socials.resume, Icon: FileIcon, span: true },
    ];
    return (
      <section id="contact">
        <SectionHeader title="Contact" />
        <Shell className="px-6 py-6 sm:px-8 sm:py-7">
          <h1 className="font-serif text-3xl sm:text-4xl">{site.contactTitle}</h1>
          <p className="my-3.5 text-[14px] leading-relaxed text-[var(--muted)]">{site.contactIntro}</p>
          <div className="rounded-xl overflow-hidden border border-[var(--line)]">
            <div className="flex items-center gap-2 bg-[var(--chip)] px-4 py-2.5 border-b border-[var(--line)] font-semibold text-xs">
              <MailIcon className="size-4" /> Email
            </div>
            <div className="p-4">
              <a href={site.socials.email} className="font-mono text-[13px] sm:text-lg break-words text-blue-400 [.light_&]:text-blue-700 hover:underline">{site.email}</a>
              <div className="flex flex-wrap gap-2.5 mt-3 text-xs font-semibold">
                <a href={site.socials.email} className="px-3 py-1.5 rounded-md bg-[var(--fg)] text-[var(--bg)]">Email me</a>
                <button type="button" onClick={copyEmail} aria-live="polite"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--line)] hover:bg-[var(--hover)]">
                  {copyState === "copied" ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy email</>}
                </button>
              </div>
              {copyState === "error" && <p role="alert" className="text-xs mt-2">Select the address above to copy it manually.</p>}
            </div>
            <div className="grid sm:grid-cols-2 gap-px bg-[var(--line)] border-t border-[var(--line)]">
              {profiles.map(({ label, href, Icon, span }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center gap-3 bg-[var(--bg)] hover:bg-[var(--chip)] px-4 py-3 text-[13px] font-semibold focus-visible:outline-offset-[-3px] ${span ? "sm:col-span-2" : ""}`}>
                  <Icon className="size-4 text-[var(--muted)]" />
                  <span>{label}
                    <span className="mt-0.5 block text-[11px] font-mono text-[var(--muted)]">
                      {href === site.socials.resume ? "PDF" : href.replace(/^https?:\/\/(www\.)?[^/]+\//, "").replace(/\/$/, "")}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto size-3.5 text-[var(--muted)]" />
                </a>
              ))}
            </div>
          </div>
        </Shell>
      </section>
    );
  }

  return (
    <div id="contact">
      <SectionHeader title="Contact" />
      <Shell>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--line)]">
          {contactLinks.map((l) => {
            const IconComponent = l.Icon;
            return (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2.5 bg-[var(--bg)] px-4 py-4 text-[13px] font-medium transition-colors duration-200 hover:bg-[var(--hover)]"
              >
                <span className="grid size-8 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                  <IconComponent className="size-4" />
                </span>
                <span className="text-[var(--muted)] transition-colors group-hover:text-[var(--fg)]">
                  {l.label}
                </span>
                <ArrowUpRight className="size-3.5 text-[var(--soft)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)]" />
              </a>
            );
          })}
        </div>
      </Shell>
    </div>
  );
}
