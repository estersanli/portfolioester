import { useState, useEffect, useRef } from "react";
import { SKILLS } from "../data/portfolio";
import TechnologyFeed from "../components/TechnologyFeed";
export default function Skills() {
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (barRefs.current[0]) observer.observe(barRefs.current[0]);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28" style={{ background: "var(--page-alt)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-highlight text-sm font-semibold tracking-widest uppercase mb-3">Habilidades</p>
          <h2 className="font-bold text-3xl md:text-4xl text-text" style={{ fontFamily: "'Work Sans', sans-serif" }}>
            Tecnologias que utilizo
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.name}
              ref={(el) => { if (i === 0) barRefs.current[0] = el; }}
              className="bg-surface border border-border rounded-2xl p-6 hover:border-highlight/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 p-3 bg-surface2 rounded-xl group-hover:bg-highlight/10 transition-colors">
                  {skill.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-text" style={{ fontFamily: "'Work Sans', sans-serif" }}>{skill.name}</h3>
                    <span className="text-accent font-bold text-sm">{skill.level}%</span>
                  </div>
                  <p className="text-muted text-sm leading-relaxed">{skill.description}</p>
                </div>
              </div>
              <div className="h-1.5 bg-surface2 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
                  style={{ width: animated ? `${skill.level}%` : "0%", transitionDelay: `${i * 100}ms` }}
                />
              </div>
            </div>
          ))}
        </div>
        <TechnologyFeed />
      </div>
    </section>
  );
}
