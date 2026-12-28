import { ArrowRight, ExternalLink } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

const projects = [
  {
    title: "School Activities",
    description:
      "Staff dashboard and parent progress pages built for Maria Montessori School, Kumasi. Private, because it holds children's data; walkthrough on request.",
    tags: ["React", "TypeScript", "Firebase", "Cloudflare Workers"],
  },
  {
    title: "DASH bus booking",
    description:
      "Bus booking for Ghana with seat selection, QR tickets and Mobile Money or card payment in test mode.",
    tags: ["React", "Express", "MySQL", "Redis"],
    demoUrl: "https://rideshare-bus-app.vercel.app",
  },
  {
    title: "Lexi",
    description:
      "A Mac app that turns podcasts, videos and articles into French and Mandarin flashcards.",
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-center gap-3">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <ExternalLink size={20} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} code`} className="text-foreground/80 hover:text-primary transition-colors duration-300">
                      <SiGithub size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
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