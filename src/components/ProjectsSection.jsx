import { ArrowRight, ExternalLink } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";

const projects = [
  {
    id: 1,
    title: "Interactive Weather App",
    description: "A user-friendly weather app using React, Tailwind and Open Meteo API.",
    image: "/projects/map-preview.png",
    tags: ["React", "TailwindCSS"],
    demoUrl: "https://weather-app-mase4.vercel.app/",
    githubUrl: "https://github.com/TheRealMSS/WeatherApp",
  },
  {
    id: 2,
    title: "Weather Popup Extension",
    description:
      "A Plasmo-powered browser extension that shows live weather for your city right from the toolbar — no tab required.",
    image: "/projects/plasmo.png",
    tags: ["TypeScript", "D3.js", "Next.js"],
    demoUrl: "https://drive.google.com/file/d/1LIhssA0rSiAkOmaXxLmc52PS588Iy2Bg/view?usp=sharing",
    githubUrl: "https://github.com/TheRealMSS/Weather-Extension",
  },
  {
    id: 3,
    title: "Calculator App",
    description:
      "A modern, responsive calculator app built with clean React and TailwindCSS.",
    image: "/projects/calculator.png",
    tags: ["React", "Node.js", "TailwindCSS"],
    demoUrl: "https://react-calculator-ten-umber.vercel.app/",
    githubUrl: "https://github.com/TheRealMSS/React-Calculator",
  },
{
    id: 4,
    title: "Habit Tracker (In Progress)", 
    description:
      "This habit tracker lets you add, delete, and track your daily habits by recording the number of days per week you complete them.",
    image: "/projects/habits.png",
    tags: ["React", "TailwindCSS"],
    demoUrl: "https://habit-tracker-mase4.vercel.app/",
    githubUrl: "https://github.com/TheRealMSS/Habit-Tracker",
  },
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
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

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
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <SiGithub size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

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