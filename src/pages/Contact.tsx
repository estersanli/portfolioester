import { useState, type FormEvent } from "react";
import Button from "../components/Button";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    const subject = encodeURIComponent(`Contato pelo portfólio: ${form.name}`);
    const body = encodeURIComponent(`Nome: ${form.name}\nE-mail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:estersantoslima884@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-28" style={{ background: "var(--page-alt)" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-highlight text-sm font-semibold tracking-widest uppercase mb-3">Contato</p>
          <h2 className="font-bold text-3xl md:text-4xl text-text mb-4" style={{ fontFamily: "'Work Sans', sans-serif" }}>
            Vamos trabalhar juntos?
          </h2>
          <p className="text-muted max-w-md mx-auto">
            Estou disponível para oportunidades e colaborações. Entre em contato e vamos conversar!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-text font-bold text-lg mb-6" style={{ fontFamily: "'Work Sans', sans-serif" }}>
                Informações de contato
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 8l9-5 9 5v9a1 1 0 01-1 1H4a1 1 0 01-1-1V8z"/><polyline points="3,8 12,13 21,8"/></svg>,
                    label: "E-mail",
                    value: "estersantoslima884@gmail.com",
                    href: "mailto:estersantoslima884@gmail.com",
                  },
                  {
                    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.1.82-.26.82-.58v-2.02c-3.34.72-4.04-1.61-4.04-1.61-.55-1.4-1.34-1.77-1.34-1.77-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.65 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>,
                    label: "GitHub",
                    value: "github.com/estersanli",
                    href: "https://github.com/estersanli",
                  },
                  {
                    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
                    label: "LinkedIn",
                    value: "linkedin.com/in/esterl",
                    href: "https://linkedin.com/in/estersanli",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 p-4 bg-surface border border-border rounded-xl hover:border-highlight/30 transition-all group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-accent text-bg group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-muted text-xs mb-0.5">{item.label}</div>
                      <div className="text-text text-sm font-medium break-all">{item.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {sent && (
              <div className="bg-highlight/10 border border-highlight/30 text-highlight text-sm px-4 py-3 rounded-xl">
                O aplicativo de e-mail será aberto com sua mensagem. Confira e envie por lá.
              </div>
            )}
            <div>
              <label htmlFor="name" className="block text-muted text-sm mb-2">Nome</label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Seu nome completo"
                className="w-full bg-surface border border-border text-text rounded-xl px-4 py-3 text-sm placeholder-placeholder focus:outline-none focus:border-highlight/50 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-muted text-sm mb-2">E-mail</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="seu@email.com"
                className="w-full bg-surface border border-border text-text rounded-xl px-4 py-3 text-sm placeholder-placeholder focus:outline-none focus:border-highlight/50 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-muted text-sm mb-2">Mensagem</label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Como posso te ajudar?"
                className="w-full bg-surface border border-border text-text rounded-xl px-4 py-3 text-sm placeholder-placeholder focus:outline-none focus:border-highlight/50 transition-colors resize-none"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-accent text-bg font-semibold py-3.5 rounded-full hover:bg-accent/90 transition-colors"
            >
              Abrir e-mail para enviar
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
