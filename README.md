# Portfólio — Sávio Gabriel (v2)

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Estrutura

```
src/
  data/profile.ts         ← TODO o conteúdo (textos, projetos, experiência, stack, SEO)
  app/
    layout.tsx            ← fontes, metadata, Open Graph, JSON-LD (schema.org Person)
    page.tsx              ← monta as seções
    not-found.tsx         ← página 404
    opengraph-image.tsx   ← imagem de compartilhamento gerada no build
    sitemap.ts · robots.ts · manifest.ts · icon.svg
  components/
    Preloader.tsx         ← tela de carregamento (1x por sessão)
    Navbar.tsx            ← menu, seção ativa, barra de progresso, menu mobile
    Footer.tsx
    sections/             ← Hero, Marquee, About, Experience, Projects, Skills, Contact
    ui/                   ← Reveal, Counter, Spotlight, CopyEmail, Icon
public/
  images/                 ← fotos otimizadas (webp)
  v1/                     ← o primeiro site (2023), preservado em /v1/index.html
scripts/cut-bg.mjs        ← remove fundo branco de fotos
```

## Para editar

- Conteúdo: só `src/data/profile.ts`.
- Domínio: defina `NEXT_PUBLIC_SITE_URL` (veja `.env.example`) — usado em canonical, sitemap, OG e JSON-LD.
- Screenshots dos projetos: salve em `public/projects/<slug>.webp` e preencha `image` no projeto.

Deploy recomendado: Vercel (importar o repositório, sem configuração extra).
