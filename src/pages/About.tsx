import esterPhoto from "../imports/WhatsApp_Image_2026-09-01_at_11.20.02.jpeg";
export default function About() {
  return (
    <section id="about" className="py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square max-w-sm mx-auto md:mx-0 rounded-2xl overflow-hidden border border-border bg-surface">
              <img
                src={esterPhoto}
                alt="Ester Lima - desenvolvedora"
                className="w-full h-full object-cover opacity-75"
              />
            </div>
            {/* Stats */}
            <div className="absolute -bottom-6 -right-0 md:right-0 grid grid-cols-2 gap-3">
              <div className="bg-surface border border-border rounded-xl p-4 text-center">
                <div className="text-accent font-bold text-2xl" style={{ fontFamily: "'Work Sans', sans-serif" }}>3+</div>
                <div className="text-muted text-xs mt-1">Projetos</div>
              </div>
              <div className="bg-surface border border-border rounded-xl p-4 text-center">
                <div className="text-accent font-bold text-2xl" style={{ fontFamily: "'Work Sans', sans-serif" }}>5+</div>
                <div className="text-muted text-xs mt-1">Tecnologias</div>
              </div>
            </div>
          </div>

          <div>
            <p className="text-highlight text-sm font-semibold tracking-widest uppercase mb-3">Sobre mim</p>
            <h2 className="font-bold text-3xl md:text-4xl text-text mb-6 leading-tight" style={{ fontFamily: "'Work Sans', sans-serif" }}>
              Criando experiências digitais
            </h2>
            <p className="text-muted leading-relaxed mb-8">
              Sou Ester Lima, graduanda em Análise e Desenvolvimento de Sistemas e técnica em Informática pelo IFMA. Resido em São Luís e tenho como objetivo evoluir cada vez mais na área de tecnologia.
            </p>

            <div className="space-y-4">
              {[
                { label: "Formação", value: "Análise e Desenvolvimento de Sistemas" },
                { label: "Técnica em", value: "Informática — IFMA" },
                { label: "Localização", value: "São Luís, MA" },
                { label: "E-mail", value: "estersantoslima884@gmail.com", href: "mailto:estersantoslima884@gmail.com" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 border-b border-border pb-4">
                  <span className="text-highlight mt-0.5">▸</span>
                  <div>
                    <span className="text-muted text-sm">{item.label}: </span>
                    {item.href ? (
                      <a href={item.href} className="text-text text-sm break-all hover:text-highlight transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-text text-sm">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
