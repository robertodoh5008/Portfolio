import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Summary from "@/components/Summary";
import Education from "@/components/Education";
import Tools from "@/components/Tools";
import Skills from "@/components/Skills";

export default function Page() {
  return (
    <div className="min-h-screen">
      <Hero />

      <main className="mx-auto max-w-5xl px-6 py-10 pb-20">
        {/* Two-column grid: Experience left, sidebar right */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6">

          {/* Left column — Experience */}
          <div>
            <Experience />
          </div>

          {/* Right column — Summary, Education, Tools, Skills */}
          <div className="flex flex-col gap-6 h-full">
            <Summary />
            <Education />
            <Tools />
            <Skills />
          </div>

        </div>
      </main>

      <footer className="border-t border-[rgb(var(--border))] py-6 px-6">
        <p className="mx-auto max-w-5xl text-xs text-[rgb(var(--muted))]">
          &copy; {new Date().getFullYear()} Robert Iheanyichukwu Odoh
        </p>
      </footer>
    </div>
  );
}
