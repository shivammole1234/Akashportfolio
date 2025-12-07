import { Code2, Database, Server, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Frontend",
    description: "React, Next.js, TypeScript",
  },
  {
    icon: Server,
    title: "Backend",
    description: "Node.js, Express, APIs",
  },
  {
    icon: Database,
    title: "Database",
    description: "MongoDB, PostgreSQL, Prisma",
  },
  {
    icon: Sparkles,
    title: "Cloud",
    description: "AWS, Supabase, CI/CD",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-heading text-center">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12 text-lg">
            A little bit about myself
          </p>

          <div className="glass-card p-8 md:p-12 mb-12">
            <p className="text-foreground text-lg leading-relaxed mb-6">
              I'm a <span className="text-primary font-semibold">MERN Stack Engineer</span> with 
              <span className="text-primary font-semibold"> 3+ years of experience</span> building 
              production-ready web applications. I specialize in creating scalable, maintainable, 
              and user-friendly solutions that solve real-world problems.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              My expertise spans the full development lifecycle — from designing robust database schemas 
              and building RESTful APIs to crafting responsive and intuitive user interfaces. I'm proficient 
              in <span className="text-foreground">React, Next.js, Node.js, Express, MongoDB, PostgreSQL, Prisma,</span> and 
              <span className="text-foreground"> Supabase</span>.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I'm well-versed in authentication systems (JWT, OAuth), cloud deployments, CI/CD pipelines, 
              Git workflows, and Agile methodologies. I'm passionate about writing clean code and 
              continuously learning new technologies to stay at the cutting edge.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass-card-hover p-6 text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
