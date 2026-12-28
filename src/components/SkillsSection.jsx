const groups = [
  { title: "Languages", items: ["JavaScript", "TypeScript", "SQL", "HTML", "CSS"] },
  { title: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
  { title: "Backend and data", items: ["Node.js", "Express", "Cloudflare Workers", "MySQL", "PostgreSQL", "Firestore", "Redis"] },
  { title: "Tools", items: ["Git", "GitHub", "Docker", "Vitest", "Playwright"] },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group) => (
            <div key={group.title} className="bg-card p-6 rounded-lg shadow-xs">
              <h3 className="font-semibold text-lg mb-4">{group.title}</h3>
              <ul className="flex flex-wrap justify-center gap-2">
                {group.items.map((item) => (
                  <li key={item} className="px-3 py-1 text-sm border rounded-full">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
