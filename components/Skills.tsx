import { profile } from "@/data/profile";

export default function Skills() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))] p-6 flex-1"
    >
      <h2
        id="skills-heading"
        className="text-sm font-extrabold uppercase tracking-widest text-[rgb(var(--fg))] mb-5"
      >
        Skills
      </h2>

      <div className="space-y-3">
        {profile.skills.map((group) => (
          <div key={group.category}>
            <p className="text-xs font-semibold text-[rgb(var(--muted))] uppercase tracking-wide mb-1">
              {group.category}
            </p>
            <p className="text-sm text-[rgb(var(--fg))] leading-relaxed">
              {group.items.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
