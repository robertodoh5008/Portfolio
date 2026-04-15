// ─────────────────────────────────────────────────────────────────────────────
// portfolio/data/profile.ts  ←  Edit this file to update your portfolio
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  // ── Identity ────────────────────────────────────────────────────────────────
  name: "Robert Iheanyichukwu Odoh",
  tagline: "Full Stack Software Engineer | IT Professional",
  location: "Windsor, ON, Canada",
  email: "odoh@uwindsor.ca",

  // ── External links ──────────────────────────────────────────────────────────
  links: {
    github: "https://github.com/robertodoh5008",
    portfolio: "#",
    linkedin: "https://linkedin.com/in/robert-odoh",
    // Replace "#" with the URL to your hosted resume PDF once uploaded
    resume: "/Robert Iheanyichukwu Odoh .pdf",
  },

  // ── Summary ─────────────────────────────────────────────────────────────────
  summary:
    "I'm a new grad Full Stack Developer who's, while in school, managed to provide value to various products and teams. I'm now looking for a full-time position where my designs will be able to have an impact, and where I'll be able to learn from design industry leaders!",
  summaryContact: "Sounds like a match? Let's talk!",

  // ── Profile photo (filename inside /public) ──────────────────────────────
  photo: "/profile.jpg",

  // ── Experience ──────────────────────────────────────────────────────────────
  experience: [
    {
      company: "Black Boys Code",
      location: "Remote, ON",
      role: "Technical Program Lead",
      period: "Dec 2024 – Present",
      bullets: [
        "Managed an annual portfolio of $1M delivering national programs across 14 chapters to 6,000+ learners.",
        "Led creation of an AI Tutor (budget $250K), influencing 3,000+ learners and increasing learner retention.",
        "Coordinated instructors and program leadership to execute curriculum aligned with organizational objectives.",
        "Led post-session performance reviews and implemented data-driven improvements based on team feedback.",
      ],
    },
    {
      company: "Windsor Detroit Bridge Authority",
      location: "Windsor, ON",
      role: "Information Services Co-op Student",
      period: "Aug 2023 – Aug 2025",
      bullets: [
        "Enhanced end-user device enablement by configuring and maintaining hardware and OS, resulting in a 40% increase in user satisfaction within 2 years.",
        "Collaborated with IT administrator to upgrade the cloud network, improving bandwidth and reducing vulnerabilities by 30%.",
        "Developed scripts and tools to automate workflows and maintain existing applications.",
        "Assisted in collecting and documenting user requirements for system enhancements.",
        "Troubleshot application issues and supported incident resolution in a production environment.",
      ],
    },
    {
      company: "University of Windsor",
      location: "Windsor, ON",
      role: "Data Management Intern",
      period: "May 2022 – May 2023",
      bullets: [
        "Assisted with data and system migrations across platforms, ensuring 99.9% accuracy and minimal disruption to end users.",
        "Streamlined document organization and access workflows, improving information retrieval efficiency.",
        "Developed and maintained automated workflows to support system monitoring and operational reporting.",
        "Worked collaboratively with cross-functional IT teams to support technology initiatives.",
      ],
    },
    {
      company: "University of Windsor",
      location: "Windsor, ON",
      role: "IT Service Desk",
      period: "Sep 2020 – Jan 2022",
      bullets: [
        "Provided first-tier technical support to assist users with application and software questions.",
        "Configured and deployed 100+ new devices within 2 years, enhancing user productivity.",
        "Contributed to a comprehensive knowledge base through detailed documentation of technical procedures.",
        "Implemented secure VPN solutions, improving user access reliability by 40% within 1 month.",
      ],
    },
  ],

  // ── Education ───────────────────────────────────────────────────────────────
  education: [
    {
      degree: "MSc Computer Science Co-op",
      school: "University of Windsor",
      year: "May 2023 – Dec 2025",
      note: "",
    },
    {
      degree: "BSc Honours Computer Science with Software Engineering Co-op",
      school: "University of Windsor",
      year: "Sep 2018 – Dec 2023",
      note: "",
    },
  ],

  // ── Tools & Technologies ────────────────────────────────────────────────────
  tools: [
    "Python",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Node.js",
    "Next.js",
    "Java",
    "C#",
    ".NET",
    "PostgreSQL",
    "MySQL",
    "REST APIs",
    "Git / GitHub",
    "Azure DevOps",
    "Power BI",
    "Power Automate",
    "SharePoint",
    "Microsoft Purview",
    "CI/CD",
    "Playwright",
  ],

  // ── Skills ──────────────────────────────────────────────────────────────────
  skills: [
    {
      category: "Languages & Frameworks",
      items: ["Python", "JavaScript", "TypeScript", "Java", "C#", "React.js", "Node.js", ".NET fundamentals"],
    },
    {
      category: "Web & Application Development",
      items: ["REST APIs", "JSON", "Web application architecture", "Application testing & debugging"],
    },
    {
      category: "AI & Data Systems",
      items: ["AI-enabled applications", "Analytics pipelines", "System automation", "Performance monitoring"],
    },
    {
      category: "Databases",
      items: ["MySQL", "PostgreSQL", "Relational data modeling"],
    },
    {
      category: "Engineering Practices",
      items: ["Git / GitHub", "Azure DevOps", "CI/CD concepts", "Technical documentation", "Incident management"],
    },
    {
      category: "Enterprise & Collaboration",
      items: ["Microsoft Excel", "SharePoint", "Power BI", "Power Automate", "Microsoft Purview"],
    },
    {
      category: "IT Operations",
      items: ["Hardware / software inventory management", "Multi-site support", "On-call support environments"],
    },
  ],
} as const;
