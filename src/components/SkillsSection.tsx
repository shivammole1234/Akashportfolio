const skillCategories = [
  {
    title: "Frontend",
    skills: ["ReactJS", "NextJS", "JavaScript", "TypeScript", "HTML5", "CSS3", "TailwindCSS", "Material UI", "Chakra UI"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT", "OAuth", "WebSockets"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Prisma", "Supabase", "Redis"],
  },
  {
    title: "Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "AWS", "Jira", "Trello", "CI/CD", "Vercel", "Netlify"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="section-heading text-center">
          <span className="gradient-text">Skills & Technologies</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-lg max-w-2xl mx-auto">
          A comprehensive toolkit that enables me to build full-stack applications from the ground up
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="glass-card p-6 md:p-8"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-semibold text-primary mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
