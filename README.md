<div align="center">

<img src=".github/cover.webp" alt="Sávio Gabriel — Desenvolvedor Full Stack" width="100%" />

# Sávio Gabriel · Portfólio

**Desenvolvedor Full Stack · Sócio na Ninc Company · Maceió/AL**

Portfólio pessoal construído com Next.js 16, React 19, TypeScript, Tailwind CSS 4 e Motion.<br/>
Animado, responsivo, acessível e otimizado para SEO.

[![CI](https://github.com/SaviogDev/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/SaviogDev/portfolio/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/licen%C3%A7a-MIT-ff2d2d)

[LinkedIn](https://www.linkedin.com/in/saviog-dev/) · [Instagram](https://www.instagram.com/saviog.dev) · [E-mail](mailto:saviog.dev@gmail.com)

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Screenshots](#screenshots)
- [Funcionalidades](#funcionalidades)
- [Stack](#stack)
- [Arquitetura](#arquitetura)
- [Rodando localmente](#rodando-localmente)
- [Editando o conteúdo](#editando-o-conteúdo)
- [Deploy](#deploy)
- [Histórico: v1](#histórico-v1)
- [Licença](#licença)

## Sobre o projeto

Este é o meu portfólio. Ele reúne minha trajetória, os produtos que construí e as formas de falar comigo.

| Projeto | O que é | Status |
| --- | --- | --- |
| [**Monity**](https://plataformamonity.com.br/) | SaaS de gestão financeira pessoal, desenvolvido sozinho do banco ao deploy | 🟢 No ar |
| [**Ninc ERP**](https://ninc.digital/) | ERP para empresas de engenharia e projetos, da proposta ao fechamento do mês | 🟢 No ar |
| [**ARX Jiu-Jitsu**](https://arxjiujitsu.com/) | Site institucional focado em conversão para academia de Maceió | 🟢 No ar |
| **Ninc Finance** | App mobile de gestão financeira | 🟠 Em desenvolvimento |
| **Ninc Brain** | Segundo cérebro para organizar ideias, notas e tarefas | 🟠 Em desenvolvimento |

## Screenshots

<table>
  <tr>
    <td width="72%"><img src=".github/screenshots/desktop.webp" alt="Página inicial no desktop" /></td>
    <td width="28%"><img src=".github/screenshots/mobile.webp" alt="Página inicial no celular" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Desktop</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

<details>
<summary>Página 404</summary>
<br/>
<img src=".github/screenshots/404.webp" alt="Página 404 personalizada" />
</details>

## Funcionalidades

**Experiência**
- Tela de carregamento com contador, exibida uma vez por sessão
- Título com entrada palavra por palavra, cargo rotativo e parallax no scroll
- Revelação de seções ao rolar, contadores animados e faixa de tecnologias em loop
- Cards com holofote que segue o cursor e brilho de fundo acompanhando o mouse
- Navbar com indicador da seção ativa, barra de progresso de leitura e menu mobile animado
- Página 404 personalizada

**SEO**
- Metadata completa: título, descrição, canonical, Open Graph e Twitter Card
- Imagem de compartilhamento gerada no build (`opengraph-image.tsx`)
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest` e favicon SVG
- Dados estruturados JSON-LD (`ProfilePage` + `Person`) com projetos e redes sociais
- Página 100% estática (SSG), com conteúdo no HTML inicial

**Qualidade**
- Responsivo do celular ao ultrawide, sem overflow horizontal
- Respeita `prefers-reduced-motion`: animações desligadas para quem pede
- Link "pular para o conteúdo", landmarks semânticos e `aria-*` nos controles
- Imagens em WebP via `next/image` e fontes self-hosted via `next/font`
- CI no GitHub Actions rodando lint e build a cada push e pull request

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) |
| UI | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com/) |
| Animação | [Motion](https://motion.dev/) |
| Fontes | Space Grotesk, Inter e JetBrains Mono (`next/font`) |
| Qualidade | ESLint + GitHub Actions |

## Arquitetura

```
src/
├── data/
│   └── profile.ts            # Fonte única de conteúdo: textos, projetos, experiência, stack, SEO
├── app/
│   ├── layout.tsx            # Fontes, metadata global, JSON-LD
│   ├── page.tsx              # Composição das seções
│   ├── not-found.tsx         # Página 404
│   ├── opengraph-image.tsx   # Imagem de compartilhamento gerada
│   ├── sitemap.ts · robots.ts · manifest.ts · icon.svg
│   └── globals.css           # Tokens de design (@theme) e efeitos globais
└── components/
    ├── Preloader.tsx         # Tela de carregamento
    ├── Navbar.tsx            # Navegação, progresso de leitura, menu mobile
    ├── Footer.tsx
    ├── sections/             # Hero · Marquee · About · Experience · Projects · Skills · Contact
    └── ui/                   # Reveal · Counter · Spotlight · CopyEmail · Icon
public/
├── images/                   # Fotos (WebP)
├── projects/                 # Screenshots dos projetos
└── v1/                       # Primeiro portfólio (2023), preservado
scripts/
└── cut-bg.mjs                # Remove fundo branco de fotos
```

**Decisões**
- **Conteúdo separado da apresentação:** todas as seções, o SEO e o JSON-LD leem de `src/data/profile.ts`. Atualizar o portfólio é editar um arquivo só.
- **Server Components por padrão:** só o que precisa de interação ou animação é `"use client"`. O resto chega pronto no HTML.
- **Sem bibliotecas de UI ou de ícones:** ícones são SVG inline e os componentes são próprios, mantendo o bundle enxuto.

## Rodando localmente

Requisitos: Node.js 20.9+ e npm.

```bash
git clone https://github.com/SaviogDev/portfolio.git
cd portfolio
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

| Script | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Servidor de produção (após o build) |
| `npm run lint` | ESLint |

### Variáveis de ambiente

Copie `.env.example` para `.env.local`:

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site. Usada em canonical, sitemap, Open Graph e JSON-LD |

## Editando o conteúdo

Tudo fica em [`src/data/profile.ts`](src/data/profile.ts):

- `profile`: nome, cargo, bio, estatísticas e redes sociais
- `projects`: projetos com descrição, destaques, tags, cor de destaque e screenshot opcional (`image`)
- `experience`: linha do tempo
- `skills` e `marquee`: stack

Para adicionar um screenshot, salve em `public/projects/<slug>.webp` e preencha `image: "/projects/<slug>.webp"`. Sem imagem, o card desenha um mock com a cor do projeto.

## Deploy

O projeto é estático e roda em qualquer host compatível com Next.js. Na [Vercel](https://vercel.com/new):

1. Importe este repositório
2. Defina `NEXT_PUBLIC_SITE_URL` com o domínio final
3. Deploy

## Histórico: v1

Meu primeiro site, feito aos 18 anos em HTML, CSS e JavaScript puros, continua no ar em [`/v1`](public/v1/index.html). Ele mostra de onde eu saí.

## Licença

O código está sob a licença [MIT](LICENSE). Fotos, logotipos e textos pessoais não estão incluídos na licença e não devem ser reutilizados sem autorização.

<div align="center">
<br/>
Feito por <a href="https://www.linkedin.com/in/saviog-dev/">Sávio Gabriel</a> em Maceió.
</div>
