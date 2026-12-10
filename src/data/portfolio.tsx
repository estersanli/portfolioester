import portflowScreenshot from "../imports/portflow-ai.jpeg";
import adequaScreenshot from "../imports/adequa.jpeg";
import ceumaScreenshot from "../imports/ceuma-bolsas.jpeg";
export const SKILLS = [
  {
    name: "Python",
    level: 70,
    description: "Scripts, automações e introdução ao back-end",
    icon: (
      <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
        <path d="M24 4C13 4 13.6 9 13.6 9l.01 5.2H24.2v1.6H9.6S4 15.1 4 26.3c0 11.2 6.2 10.8 6.2 10.8h3.7v-5.2s-.2-6.2 6.1-6.2h10.5s5.9.1 5.9-5.7V9.7S37.3 4 24 4zm-5.8 3.3a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8z" fill="#3670A0"/>
        <path d="M24.1 44C35.1 44 34.5 39 34.5 39l-.01-5.2H23.9v-1.6h14.6S44 32.9 44 21.7c0-11.2-6.2-10.8-6.2-10.8H34v5.2s.2 6.2-6.1 6.2H17.4s-5.9-.1-5.9 5.7v10.3S10.8 44 24.1 44zm5.7-3.3a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8z" fill="#FFD43B"/>
      </svg>
    ),
  },
  {
    name: "JavaScript",
    level: 75,
    description: "Lógica de programação, DOM e interatividade web",
    icon: (
      <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
        <rect width="48" height="48" rx="4" fill="#F7DF1E"/>
        <path d="M12 36.5l3.5-2.1c.7 1.2 1.3 2.2 2.8 2.2 1.4 0 2.3-.6 2.3-2.8V22h4.3v11.9c0 4.6-2.7 6.7-6.6 6.7-3.5 0-5.6-1.8-6.3-4.1zM29 36.1l3.5-2c.9 1.5 2.1 2.6 4.2 2.6 1.8 0 2.9-.9 2.9-2.1 0-1.5-1.1-2-3.1-2.9l-1-.5c-3.1-1.3-5.1-3-5.1-6.5 0-3.2 2.5-5.7 6.3-5.7 2.7 0 4.7 1 6.1 3.4l-3.3 2.1c-.7-1.3-1.5-1.8-2.7-1.8-1.3 0-2.1.8-2.1 1.8 0 1.3.8 1.8 2.7 2.6l1 .5c3.6 1.6 5.7 3.1 5.7 6.7 0 3.8-3 6-7 6-3.9 0-6.5-1.9-7.7-4.2z" fill="#000"/>
      </svg>
    ),
  },
  {
    name: "HTML",
    level: 85,
    description: "Estruturação semântica e acessível de páginas web",
    icon: (
      <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
        <path d="M8 4l3.2 36 12.8 3.6L36.8 40 40 4H8z" fill="#E44D26"/>
        <path d="M24 41.2V7H40L37.1 38.4 24 41.2z" fill="#F16529"/>
        <path d="M24 22h-7.4l-.5-5.5H24v-5.3H10.8l1.4 15.8H24V22zm0 11.8l-5.4-1.5-.4-4.2h-5.3l.7 7.9L24 39.2v-5.4z" fill="#fff"/>
        <path d="M24 22v5h6.8l-.6 6.3-6.2 1.5v5.4l11.2-3.1 1-10.1H24V22zm0-10.8v5.3h13.4l.4-5.3H24z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: "CSS",
    level: 80,
    description: "Estilização, layouts responsivos e animações",
    icon: (
      <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
        <path d="M8 4l3.2 36 12.8 3.6L36.8 40 40 4H8z" fill="#1572B6"/>
        <path d="M24 41.2V7H40L37.1 38.4 24 41.2z" fill="#33A9DC"/>
        <path d="M24 22h7.4l.5-5.5H24v-5.3h13.2l-1.4 15.8H24V22zm0 11.8l5.4-1.5.4-4.2h5.3l-.7 7.9L24 39.2v-5.4z" fill="#fff"/>
        <path d="M24 22v5h-6.8l.6 6.3 6.2 1.5v5.4l-11.2-3.1-1-10.1H24V22zm0-10.8v5.3H10.6l-.4-5.3H24z" fill="#EBEBEB"/>
      </svg>
    ),
  },
  {
    name: "React",
    level: 65,
    description: "Componentes, hooks e interfaces dinâmicas modernas",
    icon: (
      <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
        <circle cx="24" cy="24" r="4" fill="#61DAFB"/>
        <ellipse cx="24" cy="24" rx="20" ry="7.5" stroke="#61DAFB" strokeWidth="2" fill="none"/>
        <ellipse cx="24" cy="24" rx="20" ry="7.5" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(60 24 24)"/>
        <ellipse cx="24" cy="24" rx="20" ry="7.5" stroke="#61DAFB" strokeWidth="2" fill="none" transform="rotate(120 24 24)"/>
      </svg>
    ),
  },
];

export const PROJECTS = [
  {
    title: "Portflow AI",
    description: "Plataforma desenvolvida para auxiliar o Instituto Everest na gestão portuária, com recursos para identificar e rastrear navios e acompanhar o status das embarcações.",
    image: portflowScreenshot,
    imageAlt: "Painel de credenciamento institucional do Portflow AI",
  },
  {
    title: "ADEQUA",
    description: "Plataforma desenvolvida para a STC-MA para apoiar o cumprimento da Lei Geral de Proteção de Dados (LGPD) e manter o controle sobre o tratamento dos dados.",
    image: adequaScreenshot,
    imageAlt: "Painel de relatórios do ADEQUA com gráficos de processos, riscos e tarefas",
  },
  {
    title: "Automação de Bolsas — CEUMA",
    description: "Sistema para a Central de Atendimento do CEUMA que automatiza a renovação de bolsas ProUni e do financiamento FIES, com assinatura digital pelo gov.br.",
    image: ceumaScreenshot,
    imageAlt: "Tela do CEUMA com o status da bolsa e o termo de renovação para assinatura digital",
  },
];


