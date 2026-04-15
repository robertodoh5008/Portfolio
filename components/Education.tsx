import { profile } from "@/data/profile";

export default function Education() {
  return (
    <section
      aria-labelledby="education-heading"
      className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))] p-6"
    >
      <h2
        id="education-heading"
        className="text-base font-extrabold uppercase tracking-widest text-[rgb(var(--fg))] mb-5"
      >
        Education
      </h2>

      <div className="divide-y divide-[rgb(var(--border))]">
        {profile.education.map((item, i) => (
          <div key={i} className="py-4 first:pt-0 last:pb-0">
            <p className="text-sm font-bold text-[rgb(var(--fg))] leading-snug">
              {item.degree}
            </p>
            <p className="text-sm font-semibold text-[rgb(var(--muted))] mt-0.5">
              {item.school} ({item.year})
            </p>
            {item.note && (
              <p className="text-xs text-[rgb(var(--muted))] mt-1 leading-relaxed">
                {item.note}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
