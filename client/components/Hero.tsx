import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

type CodeToken = {
  text: string;
  className: string;
};

const codeLines: CodeToken[][] = [
  [
    { text: "const ", className: "text-slate-200" },
    { text: "developer", className: "text-sky-300" },
    { text: " = {", className: "text-slate-200" },
  ],
  [
    { text: "  name", className: "text-amber-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"Punith M U"', className: "text-emerald-300" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "  role", className: "text-amber-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"Computer Science Engineer"', className: "text-emerald-300" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "  skills", className: "text-amber-300" },
    { text: ": ", className: "text-slate-400" },
    { text: "[", className: "text-slate-200" },
    { text: '"Java", ', className: "text-sky-300" },
    { text: '"Python", ', className: "text-sky-300" },
    { text: '"React", ', className: "text-sky-300" },
    { text: '"SQL"', className: "text-sky-300" },
    { text: "]", className: "text-slate-200" },
    { text: ",", className: "text-slate-400" },
  ],
  [
    { text: "  status", className: "text-amber-300" },
    { text: ": ", className: "text-slate-400" },
    { text: '"Available for internships"', className: "text-emerald-300" },
  ],
  [{ text: "};", className: "text-slate-200" }],
];

function getTotalChars(lines: CodeToken[][]) {
  return lines.reduce(
    (count, line) => count + line.reduce((sum, token) => sum + token.text.length, 0),
    0,
  );
}

function renderTypedCode(lines: CodeToken[][], typedChars: number) {
  let remaining = typedChars;

  return lines.map((line, lineIndex) => {
    const renderedTokens = line.map((token, tokenIndex) => {
      if (remaining <= 0) {
        return null;
      }

      const visibleText = token.text.slice(0, Math.min(token.text.length, remaining));
      remaining -= visibleText.length;

      if (!visibleText) {
        return null;
      }

      return (
        <span key={`${lineIndex}-${tokenIndex}`} className={token.className}>
          {visibleText}
        </span>
      );
    });

    return (
      <div key={lineIndex} className="whitespace-pre">
        {renderedTokens}
      </div>
    );
  });
}

export default function Hero() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [typedChars, setTypedChars] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const totalChars = useMemo(() => getTotalChars(codeLines), []);

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/punith-mu/",
      label: "GitHub",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/punith-m-u-4677a0365/",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:punithumesh13@gmail.com",
      label: "Email",
    },
  ];

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setIsReducedMotion(motionQuery.matches);

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);

    return () => motionQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isReducedMotion) {
      setTypedChars(totalChars);
      return;
    }

    let timerId: number | undefined;
    let cancelled = false;

    const tick = () => {
      if (cancelled) {
        return;
      }

      setTypedChars((current) => {
        if (current >= totalChars) {
          timerId = window.setTimeout(() => {
            if (!cancelled) {
              setTypedChars(0);
              tick();
            }
          }, 1600);

          return current;
        }

        timerId = window.setTimeout(tick, current < 14 ? 55 : 24);
        return current + 1;
      });
    };

    timerId = window.setTimeout(tick, 350);

    return () => {
      cancelled = true;
      if (timerId) {
        window.clearTimeout(timerId);
      }
    };
  }, [isReducedMotion, totalChars]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }

    const onMouseMove = (event: MouseEvent) => {
      const rect = editor.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      const rotateX = Math.max(-10, Math.min(10, y));
      const rotateY = Math.max(-14, Math.min(14, x));

      editor.style.setProperty("--editor-rotate-x", `${rotateX}deg`);
      editor.style.setProperty("--editor-rotate-y", `${rotateY}deg`);
      editor.style.setProperty("--editor-glow-x", `${50 + x * 1.2}%`);
      editor.style.setProperty("--editor-glow-y", `${45 + y * 1.2}%`);
    };

    const onMouseLeave = () => {
      editor.style.setProperty("--editor-rotate-x", "0deg");
      editor.style.setProperty("--editor-rotate-y", "0deg");
      editor.style.setProperty("--editor-glow-x", "50%");
      editor.style.setProperty("--editor-glow-y", "45%");
    };

    editor.addEventListener("mousemove", onMouseMove);
    editor.addEventListener("mouseleave", onMouseLeave);

    return () => {
      editor.removeEventListener("mousemove", onMouseMove);
      editor.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-in">
            {/* Greeting */}
            <div className="flex items-center gap-2">
              <span className="text-3xl">👋</span>
              <p className="text-primary font-semibold">
                Hey there! Welcome to my portfolio
              </p>
            </div>

            {/* Main Heading */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
                I'm <span className="gradient-text">Punith M U</span>
              </h1>
              <div className="h-12 flex items-center">
                <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                  <span className="inline-block">
                    <span className="gradient-text font-bold">
                      Computer Science Student
                    </span>
                  </span>
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              Passionate about web development and creating beautiful,
              responsive applications. I love learning new technologies and
              building projects that solve real problems with clean, efficient
              code.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="glass rounded-xl p-4" data-cursor="card">
                <div className="text-2xl font-bold gradient-text">2+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="glass rounded-xl p-4" data-cursor="card">
                <div className="text-2xl font-bold gradient-text">Fresher</div>
                <div className="text-sm text-muted-foreground">Experience</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#projects"
                data-cursor="button"
                data-magnetic="true"
                className="px-8 py-3.5 rounded-full bg-gradient-cyan text-background font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 flex items-center gap-2 group button-hover relative"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a
                href="#contact"
                data-cursor="button"
                data-magnetic="true"
                className="px-8 py-3.5 rounded-full glass glass-hover font-semibold flex items-center gap-2 button-hover relative"
              >
                <span className="relative z-10">Get In Touch</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <span className="text-muted-foreground text-sm">Connect:</span>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="link"
                      className="glass rounded-full p-3 glass-hover group"
                      title={social.label}
                    >
                      <Icon className="w-5 h-5 text-primary group-hover:text-primary transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side - Developer Showcase */}
          <div className="relative flex items-center justify-center min-h-[26rem] md:min-h-[32rem]">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[26rem] h-[19rem] md:w-[34rem] md:h-[24rem] rounded-full bg-sky-400/20 blur-3xl opacity-30" />
            </div>

            <div className="hidden md:block relative w-full max-w-[34rem] hero-editor-float">
              <div
                ref={editorRef}
                className="hero-editor-shell mx-auto"
                style={{
                  transform:
                    "perspective(1200px) rotateX(var(--editor-rotate-x, 0deg)) rotateY(var(--editor-rotate-y, 0deg)) translateY(0px)",
                }}
              >
                <div className="hero-editor-glow" />

                <div className="hero-editor-window">
                  <div className="hero-editor-titlebar">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="text-[11px] uppercase tracking-[0.24em] text-slate-400">
                      Punith.js
                    </div>
                    <div className="h-3 w-16 rounded-full bg-slate-800/80" />
                  </div>

                  <div className="hero-editor-body">
                    <div className="hero-editor-sidebar" aria-hidden="true">
                      <span className="hero-editor-dot hero-editor-dot-active" />
                      <span className="hero-editor-dot" />
                      <span className="hero-editor-dot" />
                      <span className="hero-editor-dot" />
                    </div>

                    <div className="hero-editor-content">
                      <div className="hero-editor-tab">developer.js</div>
                      <pre className="hero-editor-code">
                        <code className="font-mono text-[13px] leading-6 md:text-[14px]">
                          {renderTypedCode(codeLines, typedChars)}
                          <span className="hero-editor-caret" />
                        </code>
                      </pre>

                      <div className="hero-editor-terminal">
                        <div className="hero-editor-terminal-header">
                          <span className="text-[10px] uppercase tracking-[0.22em] text-slate-500">
                            terminal
                          </span>
                          <span className="text-[10px] text-slate-500">
                            pnpm dev
                          </span>
                        </div>
                        <div className="space-y-1 font-mono text-[11px] md:text-[12px] text-slate-300">
                          <div className="flex items-center gap-2">
                            <span className="text-emerald-400">&gt;</span>
                            <span>ready on localhost:8080</span>
                          </div>
                          <div className="flex items-center gap-2 text-sky-300">
                            <span className="text-emerald-400">&gt;</span>
                            <span>available for internships</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:hidden relative w-full max-w-sm">
              <div className="hero-editor-shell hero-editor-shell-mobile mx-auto">
                <div className="hero-editor-window">
                  <div className="hero-editor-titlebar">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                      <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                      <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.24em] text-slate-500">
                      Punith.js
                    </div>
                    <div className="h-3 w-12 rounded-full bg-slate-800/80" />
                  </div>

                  <div className="hero-editor-body hero-editor-body-mobile">
                    <div className="hero-editor-content">
                      <pre className="hero-editor-code hero-editor-code-mobile">
                        <code className="font-mono text-[12px] leading-5 text-slate-100">
{`const developer = {
  name: "Punith M U",
  role: "Computer Science Engineer",
  skills: ["Java", "Python", "React", "SQL"],
  status: "Available for internships"
}`}
                        </code>
                      </pre>
                      <div className="hero-editor-terminal hero-editor-terminal-mobile">
                        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                          <span className="text-emerald-400">&gt;</span>
                          <span>available for internships</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
