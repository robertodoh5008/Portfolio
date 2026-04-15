import { profile } from "@/data/profile";

export default function Tools() {
  return (
    <section
      aria-labelledby="tools-heading"
      className="rounded-lg border border-[rgb(var(--border))] bg-[rgb(var(--bg-card))] p-6"
    >
      <h2
        id="tools-heading"
        className="text-base font-extrabold uppercase tracking-widest text-[rgb(var(--fg))] mb-4"
      >
        Tools &amp; Technologies
      </h2>
      <p className="text-sm text-[rgb(var(--fg))] leading-relaxed">
        {profile.tools.join(", ")}.
      </p>
    </section>
  );
}
