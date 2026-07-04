import { Download, Award, BookOpen, Code2 } from "lucide-react";

export default function Resume() {
  const linkedInUrl = "https://www.linkedin.com/in/punith-m-u-4677a0365/";
  const portfolioUrl = "https://punithmu.netlify.app/";

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "BGS Institute of Technology",
      period: "2023 - Present",
      details:
        "Pursuing a degree with Computer Science and Engineering.",
    },
  ];

  const certifications = [
    
    {
      name: "SQL",
      issuer: "Infosys Springboard",
      date: "2024",
    },
    {
      name: "Python for Beginners",
      issuer: "Infosys Springboard",
      date: "2025",
    },
  ];

  return (
    <section
      id="resume"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl opacity-10"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Download my resume to learn more about my education, skills, and
            projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Download Card */}
          <div className="lg:row-span-2 flex flex-col justify-start">
            <div className="glass rounded-2xl p-8 sticky top-32 animate-slide-in">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-gradient-cyan/20 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Download CV</h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    Get a complete overview of my qualifications and experience
                  </p>
                </div>
                <a
                  href="/resume.pdf"
                  download="punith_mu_resume.pdf"
                  data-cursor="button"
                  data-magnetic="true"
                  className="w-full px-6 py-3 rounded-lg bg-gradient-cyan text-background font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                  Download Resume
                </a>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-sm">
                  <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    LinkedIn
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    Portfolio
                  </a>
                </div>
                <p className="text-xs text-muted-foreground">
                  Updated: {new Date().getFullYear()}
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div
            className="space-y-4 animate-slide-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/20 text-primary">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            {education.map((edu, index) => (
              <div
                key={index}
                data-cursor="card"
                className="glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0 group-hover:scale-110 transition-transform">
                    🎓
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">
                      {edu.degree}
                    </h4>
                    <p className="text-primary text-sm font-medium mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-muted-foreground text-sm mb-2">
                      {edu.period}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {edu.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div
            className="space-y-4 animate-slide-in"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-primary/20 text-primary">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>

            {certifications.map((cert, index) => (
              <div
                key={index}
                data-cursor="card"
                className="glass rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                    ✓
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-muted-foreground text-sm mb-1">
                      {cert.issuer}
                    </p>
                    <p className="text-primary text-xs font-medium">
                      {cert.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Summary */}
        <div
          className="mt-16 glass rounded-2xl p-8 animate-slide-in"
          style={{ animationDelay: "0.3s" }}
        >
          <h3 className="text-2xl font-bold mb-6">
            Skills & <span className="gradient-text">Expertise</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Python",
              "Java",
              "JavaScript",
              "TypeScript",
              "HTML/CSS",
              "React",
              "Express.js",
              "Databases",
              "Responsive Design",
              "Git & GitHub",
              "Problem Solving",
              "Web Development",
            ].map((skill) => (
              <div
                key={skill}
                className="px-4 py-3 rounded-lg bg-muted/50 text-center hover:bg-primary/20 hover:text-primary transition-all duration-300 group cursor-pointer"
              >
                <span className="font-semibold text-sm group-hover:font-bold">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
