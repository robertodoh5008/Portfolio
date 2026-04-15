import { profile } from "@/data/profile";

export default function Summary() {
  return (
    <section
      aria-labelledby="summary-heading"
      className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))] p-6"
    >
      <h2
        id="summary-heading"
        className="text-base font-extrabold uppercase tracking-widest text-[rgb(var(--fg))] mb-4"
      >
        Summary
      </h2>
      <p className="text-sm text-[rgb(var(--fg))] leading-relaxed">
        {profile.summary}
      </p>
      <p className="mt-4 text-sm text-[rgb(var(--muted))]">
        {profile.summaryContact}
      </p>
    </section>
  );
}
