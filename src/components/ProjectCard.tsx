import { useState } from "react";
import { PROJECTS } from "../data/portfolio";
import Card from "./Card";
export default function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Card className="flex flex-col bg-surface border border-border rounded-2xl overflow-hidden hover:border-highlight/30 motion-safe:transition-colors">
      <div className="aspect-video bg-surface2 grid place-items-center">
        {imageFailed ? (
          <p className="p-4 text-center text-sm text-secondary">Captura indisponível</p>
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-contain"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-bold text-lg text-text mb-2" style={{ fontFamily: "'Work Sans', sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-secondary text-sm leading-relaxed">{project.description}</p>
        {!imageFailed && (
          <div className="mt-auto pt-5">
            <a
              href={project.image}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver tela — ${project.title} (abre em nova aba)`}
              className="flex min-h-11 items-center justify-center rounded-full border border-highlight/50 text-softaccent text-sm font-semibold hover:bg-highlight/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-softaccent"
            >
              Ver tela
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}
