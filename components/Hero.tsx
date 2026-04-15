import Image from "next/image";
import { profile } from "@/data/profile";

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const PortfolioIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const iconLinks = [
  { href: profile.links.github, icon: <GitHubIcon />, label: "Github", external: true },
  { href: profile.links.portfolio, icon: <PortfolioIcon />, label: "Portfolio", external: false },
  { href: profile.links.linkedin, icon: <LinkedInIcon />, label: "LinkedIn", external: true },
  { href: `mailto:${profile.email}`, icon: <MailIcon />, label: "Email", external: false },
];

export default function Hero() {
  return (
    <header className="bg-[rgb(var(--bg-card))] border-b border-[rgb(var(--border))]">

      {/* ── Mobile layout (stacked) ── */}
      <div className="lg:hidden px-4 py-4 flex flex-col gap-3">

        {/* Name card */}
        <div className="flex items-center gap-4 bg-[rgb(var(--bg))] rounded-xl px-5 py-4">
          <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden">
            <Image src={profile.photo} alt={profile.name} fill className="object-cover object-top" priority />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[rgb(var(--fg))]">{profile.name}</h1>
            <p className="mt-0.5 text-sm text-[rgb(var(--muted))]">{profile.tagline}</p>
          </div>
        </div>

        {/* Icon row */}
        <nav aria-label="External links" className="flex items-center justify-around px-2 py-2">
          {iconLinks.map(({ href, icon, label, external }) => (
            <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex flex-col items-center gap-1.5 group" aria-label={label}>
              <span className="w-12 h-12 rounded-full bg-[rgb(var(--fg))] text-[rgb(var(--bg-card))] flex items-center justify-center group-hover:opacity-80 transition-opacity duration-150">
                {icon}
              </span>
              <span className="text-xs font-semibold text-[rgb(var(--fg))]">{label}</span>
            </a>
          ))}
        </nav>

        {/* Full-width Resume button */}
        <a href={profile.links.resume} target="_blank" rel="noopener noreferrer"
          className="flex flex-col items-center gap-1.5 bg-white text-zinc-900 rounded-xl py-4 hover:opacity-90 transition-opacity duration-150">
          <DownloadIcon />
          <span className="text-sm font-semibold">Download Resume</span>
        </a>
      </div>

      {/* ── Desktop layout (3-zone row) ── */}
      <div className="hidden lg:flex mx-auto max-w-5xl px-4 py-4 items-center gap-3">

        {/* Zone 1 — Name card */}
        <div className="flex items-center gap-4 bg-[rgb(var(--bg))] rounded-xl px-5 py-3 flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-14 h-14 shrink-0 rounded-full object-cover object-top"
          />
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[rgb(var(--fg))] whitespace-nowrap">{profile.name}</h1>
            <p className="mt-0.5 text-sm text-[rgb(var(--muted))] whitespace-nowrap">{profile.tagline}</p>
          </div>
        </div>

        {/* Zone 2 — Icon links (solid black circles, white icons) */}
        <nav aria-label="External links" className="flex items-center gap-6 justify-center flex-1">
          {iconLinks.map(({ href, icon, label, external }) => (
            <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex flex-col items-center gap-1.5 group" aria-label={label}>
              <span className="w-12 h-12 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center group-hover:opacity-80 transition-opacity duration-150">
                {icon}
              </span>
              <span className="text-xs font-semibold text-[rgb(var(--fg))]">{label}</span>
            </a>
          ))}
        </nav>

        {/* Zone 3 — Resume (distinct white card) */}
        <div className="flex justify-end flex-1">
          <a href={profile.links.resume} target="_blank" rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-1.5 bg-white text-zinc-900 rounded-xl px-8 py-3 h-full hover:opacity-90 transition-opacity duration-150">
            <DownloadIcon />
            <span className="text-sm font-semibold whitespace-nowrap">Download Resume</span>
          </a>
        </div>

      </div>
    </header>
  );
}
