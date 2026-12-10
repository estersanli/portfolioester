import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
export default function App(){return <ThemeProvider><BrowserRouter><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="sobre" element={<About/>}/><Route path="habilidades" element={<Skills/>}/><Route path="projetos" element={<Projects/>}/><Route path="contato" element={<Contact/>}/><Route path="*" element={<section className="p-12 text-center"><h1 className="text-3xl font-bold mb-6">Página não encontrada</h1><Link to="/" className="text-highlight underline">Voltar ao início</Link></section>}/></Route></Routes></BrowserRouter></ThemeProvider>}
