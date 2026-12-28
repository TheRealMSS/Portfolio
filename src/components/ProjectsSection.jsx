import { ArrowRight, Bus, ExternalLink, GraduationCap, Languages, Lock } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

const projects = [
  {
    title: "School Activities",
    kind: "Web app for a school",
    icon: GraduationCap,
    description:
      "Staff dashboard and parent progress pages for Maria Montessori School, Kumasi.",
    tags: ["React", "TypeScript", "Firebase", "Cloudflare Workers"],
    privateNote: "Private app",
    demoUrl: "/school-sign-in.jpg",
    demoLabel: "Sign-in screen",
  },
  {
    title: "DASH",
    kind: "Bus booking platform",
    icon: Bus,
    description:
      "Seat selection, QR tickets and Mobile Money or card payment in test mode, for Ghana.",
    tags: ["React", "Express", "MySQL", "Redis"],
    demoUrl: "/dash-demo.mp4",
    demoLabel: "Watch demo",
  },
  {
    title: "Lexi",
    kind: "Mac app",
    icon: Languages,
    description:
      "Turns podcasts, videos and articles into French and Mandarin flashcards.",
    tags: ["Tauri", "TypeScript", "Cloudflare Workers"],
    githubUrl: "https://github.com/TheRealMSS/lexi",
  },
];

const earlier = [
  { title: "Interactive weather map", url: "https://github.com/TheRealMSS/WeatherApp" },
  { title: "Weather browser extension", url: "https://github.com/TheRealMSS/Weather-Extension" },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Software I have built recently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {projects.map(({ icon: Icon, ...project }) => (
            <article
              key={project.title}
              className="flex flex-col bg-card border rounded-xl p-6 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-primary/60"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="grid place-items-center size-11 shrink-0 rounded-lg bg-primary/10 text-primary">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-tight">{project.title}</h3>
                  <p className="text-sm text-foreground/60">{project.kind}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-foreground/80 mb-5">
                {project.description}
              </p>

              <ul className="mt-auto flex flex-wrap content-start gap-2 min-h-16 mb-5">
                {project.tags.map((tag) => (
                  <li key={tag} className="h-7 px-2.5 text-xs font-medium leading-7 rounded-md bg-primary/10">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between gap-3 border-t pt-4 text-sm">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-primary hover:underline">
                    <ExternalLink size={16} aria-hidden="true" /> {project.demoLabel ?? "Live demo"}
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-primary hover:underline">
                    <SiGithub size={16} aria-hidden="true" /> Source code
                  </a>
                )}
                {project.privateNote && (
                  <span className="inline-flex items-center gap-2 text-foreground/60">
                    <Lock size={16} aria-hidden="true" /> {project.privateNote}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-10">
          Earlier work:{" "}
          {earlier.map((item) => (
            <a key={item.url} href={item.url} target="_blank" rel="noreferrer" className="underline hover:text-primary mx-2">
              {item.title}
            </a>
          ))}
        </p>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/TheRealMSS"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};