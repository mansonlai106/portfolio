import Image from "next/image";

type Project = {
  title: string;
  category: string;
  description: string;
  tech: string[];
  preview:
    | { type: "image"; src: string }
    | { type: "work-hours" };
  href?: string;
};

const projects: Project[] = [
  {
    title: "LINE Expense Bot",
    category: "Featured Project",
    description:
      "A self-hosted LINE expense tracking bot that uses local AI to understand natural-language entries, categorize spending, store records in Google Sheets, and generate weekly summaries.",
    tech: ["n8n", "Docker", "Ollama", "Qwen", "LINE API", "Google Sheets"],
    href: "https://github.com/mansonlai106/line-expense-bot-n8n",
    preview: { type: "image", src: "/projects/line-expense-bot.png" },
  },
  {
    title: "IT Support & Work Hours",
    category: "Internal Business Tool",
    description:
      "An internal web application for logging IT issues, generating LINE reports, and managing daily work hours. Includes Google sign-in, role-based record access, and a workload dashboard that allocates hours across teams and categories.",
    tech: [
      "Google Apps Script",
      "JavaScript",
      "HTML / CSS",
      "Google Sheets",
      "Google OAuth 2.0",
    ],
    preview: { type: "work-hours" },
  },
];

// Illustrative dashboard only — no company records or live system links.
const demoHours = [
  { label: "IT", hours: 24 },
  { label: "Store support", hours: 18 },
  { label: "Operations", hours: 12 },
  { label: "Finance", hours: 6 },
];

function WorkHoursPreview() {
  return (
    <div
      aria-label="Illustrative IT work-hours dashboard with sample data"
      className="flex h-full flex-col justify-between gap-3 bg-[#F1F5F9] p-3 text-[#334155] sm:p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold tracking-wide text-[#2563EB] sm:text-xs">
          IT SUPPORT
        </p>
        <p className="text-[9px] text-[#64748B]">Sample data</p>
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
        <p className="text-xs font-semibold sm:text-sm">Work Hours Overview</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-md bg-[#EFF6FF] p-2">
            <p className="text-[9px] text-[#64748B]">Total hours</p>
            <p className="mt-0.5 text-sm font-semibold text-[#2563EB] sm:text-base">60.0 h</p>
          </div>
          <div className="rounded-md bg-[#F8FAFC] p-2">
            <p className="text-[9px] text-[#64748B]">Categories</p>
            <p className="mt-0.5 text-sm font-semibold sm:text-base">4</p>
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {demoHours.map(({ label, hours }) => (
            <div key={label} className="grid grid-cols-[76px_1fr_20px] items-center gap-1.5 sm:grid-cols-[90px_1fr_24px]">
              <span className="truncate text-[9px] sm:text-[11px]">{label}</span>
              <div className="h-2.5 overflow-hidden rounded-full bg-[#EFF6FF]">
                <div
                  className="h-full rounded-full bg-[#3B82F6]"
                  style={{ width: `${(hours / 24) * 100}%` }}
                />
              </div>
              <span className="text-right text-[9px] sm:text-[11px]">{hours}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[9px] text-[#64748B]">Illustrative project preview</p>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-[#E5DDD4] bg-[#FFFDF9] shadow-[0_12px_36px_rgba(70,55,45,0.05)]">
      <div className="grid md:grid-cols-[0.95fr_1.05fr]">
        <div className="bg-[#D9E3E8] p-4 sm:p-5">
          {project.preview.type === "image" ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-white/60 bg-white/30">
              <Image
                src={project.preview.src}
                alt={`${project.title} preview`}
                fill
                className="object-cover object-top"
                priority={index === 0}
              />
            </div>
          ) : (
            <div className="min-h-[230px] overflow-hidden rounded-[1.25rem] border border-white/60 bg-white/30">
              <WorkHoursPreview />
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-9">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-xs italic text-[#A96948]">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#71806D]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-4 max-w-lg text-[15px] leading-7 text-[#756C64]">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#DCE4D8] bg-[#F0F4ED] px-3 py-1 text-xs text-[#61705E]"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.href ? (
            <div className="mt-7">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#302A26] px-4 py-2.5 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#443A34]"
              >
                View project
                <span aria-hidden="true">→</span>
              </a>
            </div>
          ) : (
            <p className="mt-7 text-sm text-[#756C64]">
              Internal project · Source code not publicly available
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#F7F3EE] px-6 py-16 text-[#302A26] sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#71806D]">
            Selected work
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Things I&apos;ve been
            <span className="block font-serif italic text-[#A96948]">
              working on.
            </span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-[#756C64]">
            A collection of digital projects inspired by everyday ideas,
            practical needs, and things I wanted to learn.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
