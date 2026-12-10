import { Link } from "react-router-dom";
import esterPhoto from "../imports/WhatsApp_Image_2026-09-01_at_11.20.02.jpeg";
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-4rem)] flex items-center overflow-hidden"
    >
      <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <p className="animate-fade-in-up delay-100 text-highlight text-sm font-semibold tracking-widest uppercase mb-4">
            Estudante de Análise e Desenvolvimento de Sistemas
          </p>
          <h1
            className="animate-fade-in-up delay-200 font-bold leading-tight mb-6"
            style={{ fontFamily: "'Work Sans', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
          >
            Olá, eu sou<br />
            <span className="text-accent">Ester Lima</span>
          </h1>
          <p className="animate-fade-in-up delay-300 text-secondary text-lg leading-relaxed mb-10 max-w-md">
            Desenvolvedora em formação criando experiências digitais simples, funcionais e bem construídas.
          </p>
          <div className="animate-fade-in-up delay-400 flex flex-wrap gap-4">
            <Link
              to="/projetos"
              className="bg-accent text-bg font-semibold px-7 py-3.5 rounded-full hover:bg-accent/90 transition-all duration-200 hover:scale-105"
            >
              Ver meus projetos
            </Link>
            <Link
              to="/contato"
              className="text-text font-semibold px-7 py-3.5 rounded-full border border-border hover:border-highlight/40 hover:bg-border transition-all duration-200"
            >
              Entre em contato
            </Link>
          </div>
        </div>

        <div className="animate-fade-in delay-300 flex justify-center md:justify-end">
          <div className="relative">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-border bg-surface">
              <img
                src={esterPhoto}
                alt="Foto profissional - Ester Lima"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 left-0 sm:-left-4 bg-accent text-bg text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
              Disponível para projetos ✓
            </div>
          </div>
        </div>
      </div>

      </section>
  );
}
