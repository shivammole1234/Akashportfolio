import { ArrowDown, Github, Linkedin, Download, Eye } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-mono text-sm md:text-base mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Hello, I'm
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <span className="gradient-text">Akash Meena</span>
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-medium mb-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              MERN Stack Engineer | Full-Stack Developer
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              I build scalable, high-performance web applications with the MERN stack. 
              Passionate about creating clean, efficient, and user-centric solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <a
                href="/Akash-Meena-Resume.pdf"
                download
                className="btn-primary w-full sm:w-auto"
              >
                <Download size={18} />
                Download Resume
              </a>
              <a href="#projects" className="btn-outline w-full sm:w-auto">
                <Eye size={18} />
                View Projects
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <a
                href="https://github.com/akashmeena"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/akashmeena"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Photo */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-right" style={{ animationDelay: "0.4s" }}>
            <div className="relative">
              {/* Glow Ring */}
              <div className="absolute inset-0 rounded-full animate-pulse-glow" 
                style={{ 
                  background: "var(--gradient-primary)", 
                  filter: "blur(30px)",
                  opacity: 0.5,
                  transform: "scale(1.1)"
                }} 
              />
              {/* Photo Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full p-1"
                style={{ background: "var(--gradient-primary)" }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-background">
                  <img
                    src={profilePhoto}
                    alt="Akash Meena"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
