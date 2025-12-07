import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Ishvara Tech",
    period: "2023 - Present",
    description: [
      "Leading full-stack development using React, Node.js, and MongoDB",
      "Architecting scalable microservices and implementing CI/CD pipelines",
    ],
  },
  {
    role: "Software Engineer",
    company: "Hitbullseye",
    period: "2022 - 2023",
    description: [
      "Built responsive web applications with React and NextJS",
      "Developed RESTful APIs and integrated third-party services",
    ],
  },
  {
    role: "Software Engineer",
    company: "Metadologie",
    period: "2021 - 2022",
    description: [
      "Implemented complex UI components and state management solutions",
      "Optimized database queries and improved application performance",
    ],
  },
  {
    role: "Software Engineer",
    company: "MandS Consulting",
    period: "2020 - 2021",
    description: [
      "Contributed to enterprise web applications using MERN stack",
      "Collaborated in Agile teams to deliver features on schedule",
    ],
  },
  {
    role: "Software Engineer Trainee",
    company: "Prepbytes",
    period: "2019 - 2020",
    description: [
      "Learned full-stack development fundamentals and best practices",
      "Built foundational projects using JavaScript, React, and Node.js",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative">
      {/* Background Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="section-heading text-center">
          <span className="gradient-text">Work Experience</span>
        </h2>
        <p className="text-muted-foreground text-center mb-12 text-lg max-w-2xl mx-auto">
          My professional journey building web applications
        </p>

        <div className="max-w-3xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <div
                key={`${exp.company}-${index}`}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background -translate-x-1/2 mt-1.5 z-10" />

                {/* Content */}
                <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="glass-card-hover p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="text-primary" size={20} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{exp.role}</h3>
                        <p className="text-primary text-sm">{exp.company}</p>
                        <p className="text-muted-foreground text-xs font-mono mt-1">{exp.period}</p>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
