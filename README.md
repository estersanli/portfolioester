# Portfólio — Ester Lima

Portfólio profissional de uma estudante de Análise e Desenvolvimento de Sistemas e técnica em Informática pelo IFMA. A aplicação apresenta minha formação, habilidades, projetos e formas de contato. O projeto foi desenvolvido para praticar a construção de interfaces responsivas, organização de código em React, navegação e consumo de uma API pública.

## Acesso ao projeto

- **Deploy:** inserir aqui a URL real após publicar na Vercel ou Netlify.
- **Repositório:** inserir aqui a URL real do repositório criado no GitHub.

## Funcionalidades

- Cinco páginas: Início (`/`), Sobre (`/sobre`), Habilidades (`/habilidades`), Projetos (`/projetos`) e Contato (`/contato`).
- Menu responsivo e navegação com React Router.
- Tema claro e escuro por Context API, com preferência persistida no `localStorage`.
- Apresentação dos projetos Portflow AI, ADEQUA e Automação de Bolsas — CEUMA, com capturas originais.
- Consulta à API pública do GitHub na página Habilidades, com dados reais dos repositórios oficiais React, Python e Tailwind CSS. São referências de tecnologias, não projetos de minha autoria.
- Tratamento de carregamento, falha de rede, resposta inválida e nova tentativa.
- Formulário de contato com validação HTML que prepara uma mensagem no aplicativo de e-mail do visitante. Não há servidor de envio.
- Configuração de SPA fallback para Vercel e Netlify, permitindo acesso direto às rotas.

## Tecnologias utilizadas

React 19, TypeScript, Vite 6, Tailwind CSS 4, React Router 6, Context API, Fetch API, GitHub REST API, HTML5, CSS3 e ESLint.

## Como rodar localmente

Pré-requisito: Node.js 20.19 ou superior (recomendado Node.js 22 LTS) e npm.

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal, normalmente `http://localhost:5173`.

Para checar o código e gerar o build de produção:

```bash
npm run lint
npm run build
npm run preview
```

O build é gerado em `dist/`. Não adicione `node_modules/` ao GitHub.

## Estrutura de pastas

```text
src/
├── components/       # Header, Footer, Layout, Button, Card e outros componentes
├── contexts/         # ThemeContext e ThemeProvider
├── data/             # Dados originais do portfólio e navegação
├── hooks/            # useTheme e useRepositories
├── imports/          # Fotos e capturas originais
├── pages/            # Home, About, Skills, Projects, Contact
├── services/         # api.ts — fetch e validação dos dados da API
├── App.tsx           # Rotas e providers
├── index.css         # Tailwind, temas e estilos globais
└── main.tsx          # Entrada da aplicação
```

## Capturas de tela

As capturas abaixo devem ser geradas a partir da aplicação real. Para gerar automaticamente os dois arquivos, instale o navegador do Playwright uma vez:

```bash
npx playwright install chromium
npm run build
npm run preview
```

Com o preview aberto, execute em outro terminal:

```bash
npm run screenshots
```

**Desktop:** `docs/desktop.png`

**Mobile:** `docs/mobile.png`

Após gerar as capturas, adicione-as ao repositório e substitua as duas linhas acima pelas imagens Markdown `![Desktop](docs/desktop.png)` e `![Mobile](docs/mobile.png)`.

## Publicação

1. Crie um repositório público no GitHub e envie os arquivos deste projeto (sem `node_modules` e `dist`).
2. Na Vercel, escolha Add New → Project e importe esse repositório.
3. Use o framework Vite, comando `npm run build` e diretório de saída `dist`.
4. Clique em Deploy. O arquivo `vercel.json` já contém o redirecionamento das rotas para `index.html`.
5. Se usar Netlify, os arquivos `netlify.toml` e `public/_redirects` já estão configurados.
6. Após publicar, cole a URL verdadeira na seção de acesso deste README e envie os links do GitHub e do deploy no AVA.

## Testes antes de entregar

- [ ] `npm run lint` e `npm run build` finalizam sem erros.
- [ ] Menu e links funcionam em todas as páginas.
- [ ] Tema permanece salvo após recarregar a página.
- [ ] Layout funciona em celular e desktop.
- [ ] API carrega dados e apresenta mensagem caso falhe.
- [ ] Acesso direto a `/projetos` e `/habilidades` no deploy funciona sem erro 404.
- [ ] Capturas reais desktop e mobile adicionadas ao README.
- [ ] Links públicos de repositório e deploy inseridos e verificados.
- [ ] Conferir se os endereços de GitHub e LinkedIn originais correspondem aos perfis corretos e se as capturas de projetos podem ser publicadas.

## Reflexão — entrega parcial

**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Separar essas responsabilidades deixa o projeto mais fácil de entender e manter. As páginas organizam o conteúdo de cada rota, enquanto os componentes permitem reutilizar elementos como botões e cards sem duplicar código. Já os serviços concentram a comunicação com as APIs, facilitando alterações e testes sem precisar mudar toda a interface. Essa organização ajuda bastante quando novas funcionalidades são adicionadas ou outras pessoas passam a trabalhar no mesmo projeto.

## Reflexão — entrega final

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Ter um projeto publicado permite que outras pessoas conheçam meu trabalho na prática, sem precisar instalar nada. Isso demonstra que consigo desenvolver uma aplicação e disponibilizá-la para uso. O README é importante porque explica rapidamente o objetivo do projeto, as tecnologias utilizadas, as funcionalidades e como executar a aplicação. Para um recrutador, ele facilita a avaliação tanto do resultado quanto da organização e clareza do código. Um projeto bem documentado mostra também cuidado com a manutenção e com quem vai utilizá-lo.

---

Desenvolvido por Ester Lima.
