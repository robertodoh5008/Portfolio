import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))] p-6 h-full"
    >
      <h2
        id="experience-heading"
        className="text-base font-extrabold uppercase tracking-widest text-[rgb(var(--fg))] mb-7"
      >
        Experience
      </h2>

      <div className="divide-y divide-[rgb(var(--border))]">
        {profile.experience.map((job, i) => (
          <div key={i} className="py-6 first:pt-0 last:pb-0">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <span className="text-sm font-bold text-[rgb(var(--fg))]">
                {job.company}
              </span>
              <span className="text-xs text-[rgb(var(--muted))] shrink-0">
                ({job.period})
              </span>
            </div>
            <p className="text-sm font-semibold text-[rgb(var(--muted))] mt-0.5 mb-3">
              {job.role}
            </p>
            <ul className="space-y-1.5">
              {job.bullets.map((bullet, j) => (
                <li
                  key={j}
                  className="text-sm text-[rgb(var(--fg))] leading-relaxed flex gap-2"
                >
                  <span className="text-[rgb(var(--muted))] shrink-0 mt-0.5">•</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
