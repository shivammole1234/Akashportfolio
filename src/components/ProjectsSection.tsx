import { ExternalLink, Github, Folder } from "lucide-react";

const projects = [
  {
    title: "Campaign Pulse",
    description: "A comprehensive marketing campaign management platform with real-time analytics, A/B testing, and automated reporting features.",
    tech: ["React", "Node.js", "MongoDB", "Redis", "AWS"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Cloudfo – AI Finance Platform",
    description: "AI-powered financial analytics platform providing intelligent insights, forecasting, and automated financial reporting.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "OpenAI", "Stripe"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Braided AI Chatbot",
    description: "Intelligent conversational AI chatbot with Google OAuth authentication, natural language processing, and context-aware responses.",
    tech: ["React", "Node.js", "OpenAI API", "Google OAuth", "MongoDB"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "Sidechain – AI Job Matching",
    description: "Smart job matching platform using AI to connect candidates with ideal opportunities based on skills, experience, and preferences.",
    tech: ["Next.js", "Express", "PostgreSQL", "ML Models", "Prisma"],
    liveUrl: "#",
    codeUrl: "#",
  },
  {
    title: "BlazeDeploy",
    description: "Salesforce DevOps platform streamlining deployment workflows, version control, and continuous integration for Salesforce projects.",
    tech: ["React", "Node.js", "Salesforce API", "Docker", "GitHub Actions"],
    liveUrl: "#",
    codeUrl: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <h2 className="section-heading text-center">
          <span className="gradient-text">Featured Projects</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-lg max-w-2xl mx-auto">
          A selection of projects that showcase my skills and passion for building impactful applications
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card-hover group flex flex-col h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Icon Header */}
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Folder className="text-primary" size={24} />
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 pt-2 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono text-primary/80 bg-primary/5 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
