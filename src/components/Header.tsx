import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../data/navigation';
import { useTheme } from '../hooks/useTheme';
import Button from './Button';
export default function Header() {
  const [open, setOpen] = useState(false);
  const {theme, toggleTheme} = useTheme();
  const linkClass = ({isActive}: {isActive: boolean}) => `text-sm font-medium transition-colors ${isActive ? 'text-highlight' : 'text-muted hover:text-text'}`;
  return <header className="fixed top-0 inset-x-0 z-50 bg-bg/95 backdrop-blur-md border-b border-border">
    <nav aria-label="Menu principal" className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
      <Link to="/" onClick={() => setOpen(false)} className="font-bold text-xl tracking-tight"><span className="text-accent">EL</span>.</Link>
      <ul className="hidden md:flex items-center gap-6">{NAV_LINKS.map(link => <li key={link.to}><NavLink end to={link.to} className={linkClass}>{link.label}</NavLink></li>)}</ul>
      <div className="flex items-center gap-2"><Button onClick={toggleTheme} aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'} className="border border-border text-text text-xs">{theme === 'dark' ? '☀ Claro' : '☾ Escuro'}</Button>
      <Link to="/contato" className="hidden lg:inline-flex bg-accent text-bg rounded-full px-5 py-2.5 text-sm font-semibold">Fale comigo</Link>
      <Button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" className="md:hidden border border-border text-sm">{open ? '✕' : '☰'} Menu</Button></div>
    </nav>
    {open && <nav id="mobile-nav" aria-label="Menu móvel" className="md:hidden px-6 pb-5"><ul className="flex flex-col gap-4">{NAV_LINKS.map(link => <li key={link.to}><NavLink end to={link.to} onClick={() => setOpen(false)} className={linkClass}>{link.label}</NavLink></li>)}</ul></nav>}
  </header>;
}
