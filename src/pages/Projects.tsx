import { PROJECTS } from "../data/portfolio";
import ProjectCard from "../components/ProjectCard";
export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-highlight text-sm font-semibold tracking-widest uppercase mb-3">Portfólio</p>
          <h2 className="font-bold text-3xl md:text-4xl text-text mb-4" style={{ fontFamily: "'Work Sans', sans-serif" }}>
            Projetos em destaque
          </h2>
          <p className="text-secondary max-w-md mx-auto">
            Uma seleção de trabalhos que refletem minha evolução como desenvolvedora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
