// Fonte única de conteúdo do site. Editar aqui atualiza todas as seções, SEO e JSON-LD.

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saviogabriel.dev",
  name: "Sávio Gabriel",
  title: "Sávio Gabriel — Desenvolvedor Full Stack",
  description:
    "Desenvolvedor Full Stack de Maceió/AL. Sócio da Ninc Company, criador da plataforma Monity e do Ninc ERP. Construo produtos web e mobile do banco de dados à interface.",
  locale: "pt_BR",
  keywords: [
    "Sávio Gabriel",
    "desenvolvedor full stack",
    "desenvolvedor Maceió",
    "programador Alagoas",
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Ninc Company",
    "Ninc ERP",
    "Monity",
    "portfólio",
  ],
};

export const profile = {
  name: "Sávio Gabriel",
  role: "Desenvolvedor Full Stack",
  location: "Maceió, Alagoas",
  email: "saviog.dev@gmail.com",
  roles: ["Full Stack", "Sócio na Ninc", "Product Builder", "TI & Infra"],
  headline: "Construo produtos digitais do banco de dados ao pixel.",
  intro:
    "Sou desenvolvedor full stack, sócio da Ninc Company e construo sistemas que resolvem problemas reais: gestão financeira, ERP para engenharia e sites que vendem.",
  about: [
    "Tenho 21 anos, sou de Maceió e estou no antepenúltimo período de Sistemas de Informação. Comecei a programar por curiosidade e, aos 18, publiquei meu primeiro site, este mesmo portfólio, em HTML e CSS puros.",
    "Hoje atuo há mais de um ano no mercado como desenvolvedor full stack. Construí sozinho a Monity, uma plataforma de gestão financeira com pagamentos, importação de extratos e IA, e sou sócio da Ninc Company, onde desenvolvo o Ninc ERP para empresas de engenharia e projetos.",
    "Em paralelo, faço parte do time de TI da Nortan Engenharia, cuidando de controle de acesso e migração do drive corporativo. Gosto de entender o negócio antes de escrever código, porque software bom é o que alguém usa todos os dias.",
  ],
  stats: [
    { value: 3, suffix: "+", label: "anos programando" },
    { value: 1, suffix: "+", label: "ano no mercado" },
    { value: 5, suffix: "", label: "produtos construídos" },
    { value: 2, suffix: "", label: "empresas atuando" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/SaviogDev", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/saviog-dev/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/saviog.dev", icon: "instagram" },
  ],
} as const;

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  role: string;
  status: "No ar" | "Em desenvolvimento";
  url?: string;
  /** screenshot opcional em /public (ex: "/projects/monity.webp"); sem ela, um mock é desenhado */
  image?: string;
  highlights: string[];
  tags: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "monity",
    name: "Monity",
    tagline: "O seu dinheiro finalmente sob controle.",
    description:
      "Plataforma SaaS de gestão financeira pessoal que desenvolvi sozinho, do produto ao deploy. Substitui a planilha por extrato em tempo real, cartões, metas e relatórios.",
    role: "Criador · Full Stack solo",
    status: "No ar",
    url: "https://plataformamonity.com.br/",
    image: "/projects/monity.webp",
    highlights: [
      "Assinaturas com PIX e cartão via Mercado Pago, com ativação automática",
      "Importação de extratos OFX com categorização automática",
      "Cartões, faturas e parcelamentos com fechamento automático",
      "Lançamento de gastos pelo WhatsApp e assistente com IA",
    ],
    tags: ["SaaS", "Pagamentos", "OFX", "WhatsApp", "IA"],
    accent: "#22c55e",
  },
  {
    slug: "ninc-erp",
    name: "Ninc ERP",
    tagline: "Do orçamento ao fechamento do mês, em um só sistema.",
    description:
      "ERP para empresas de engenharia e projetos, desenvolvido na Ninc Company, onde sou sócio e dev full stack. Une comercial, contratos e financeiro em um fluxo só.",
    role: "Sócio · Full Stack",
    status: "No ar",
    url: "https://ninc.digital/",
    highlights: [
      "Propostas em PDF com a marca do cliente e contrato gerado na aprovação",
      "Contas a pagar/receber, tesouraria e rateio por centro de custo",
      "Conciliação bancária por OFX e Open Finance",
      "Servidor MCP para conectar IAs (Claude, ChatGPT) ao sistema",
    ],
    tags: ["ERP", "Open Finance", "MCP", "Multi-tenant", "2FA"],
    accent: "#3b82f6",
  },
  {
    slug: "arx",
    name: "ARX Jiu-Jitsu",
    tagline: "Força, Técnica e Disciplina.",
    description:
      "Site institucional da ARX Jiu-Jitsu, academia de Maceió. Foco em conversão: agendamento de aula experimental, planos e contato direto pelo WhatsApp.",
    role: "Design & Desenvolvimento",
    status: "No ar",
    url: "https://arxjiujitsu.com/",
    image: "/projects/arx.webp",
    highlights: [
      "Funil para aula experimental gratuita",
      "Planos e modalidades integrados à Tecnofit",
      "Galeria, FAQ e contato via WhatsApp",
      "Rápido, responsivo e otimizado para SEO local",
    ],
    tags: ["Site institucional", "SEO local", "Conversão"],
    accent: "#f59e0b",
  },
  {
    slug: "ninc-finance",
    name: "Ninc Finance",
    tagline: "Gestão financeira no bolso.",
    description:
      "Aplicativo mobile de gestão financeira da Ninc Company. Estou à frente do produto e do desenvolvimento.",
    role: "Líder do projeto",
    status: "Em desenvolvimento",
    highlights: ["App mobile", "Controle de gastos e metas", "Sincronização em nuvem"],
    tags: ["Mobile", "Finanças"],
    accent: "#10b981",
  },
  {
    slug: "ninc-brain",
    name: "Ninc Brain",
    tagline: "Seu segundo cérebro.",
    description:
      "Um segundo cérebro para capturar, organizar e conectar ideias, notas e tarefas. Estou à frente do produto e do desenvolvimento.",
    role: "Líder do projeto",
    status: "Em desenvolvimento",
    highlights: ["Notas conectadas", "Organização de conhecimento", "Busca inteligente"],
    tags: ["Produtividade", "IA"],
    accent: "#f97316",
  },
];

export const experience = [
  {
    period: "2025 — Atual",
    company: "Ninc Company",
    role: "Sócio & Desenvolvedor Full Stack",
    description:
      "Desenvolvimento do Ninc ERP de ponta a ponta e liderança de novos produtos: Ninc Finance (mobile) e Ninc Brain.",
    url: "https://ninc.digital/",
  },
  {
    period: "2025 — Atual",
    company: "Nortan Engenharia",
    role: "Departamento de TI",
    description:
      "Controle de acesso e permissões do drive corporativo, migração de drive e suporte à infraestrutura da empresa.",
  },
  {
    period: "2025",
    company: "Monity",
    role: "Criador · Full Stack solo",
    description:
      "Concepção, desenvolvimento e lançamento de uma plataforma SaaS de gestão financeira com pagamentos recorrentes e IA.",
    url: "https://plataformamonity.com.br/",
  },
  {
    period: "2025",
    company: "ARX Jiu-Jitsu",
    role: "Freelancer",
    description: "Design e desenvolvimento do site institucional da academia, focado em conversão.",
    url: "https://arxjiujitsu.com/",
  },
  {
    period: "2023",
    company: "Primeiro site",
    role: "Onde tudo começou",
    description: "Com 18 anos publiquei meu primeiro portfólio em HTML, CSS e JavaScript puros. Ele ainda está no ar.",
    url: "/v1/index.html",
  },
];

// Confira e ajuste para refletir exatamente a sua stack.
export const skills = [
  {
    title: "Front-end",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "HTML & CSS", "React Native"],
  },
  {
    title: "Back-end",
    items: ["Node.js", "APIs REST", "PostgreSQL", "Autenticação & 2FA", "Webhooks", "Integração de pagamentos"],
  },
  {
    title: "Produto & IA",
    items: ["Modelagem de domínio", "MCP", "LLMs / Agentes", "SaaS multi-tenant", "UX orientado a conversão"],
  },
  {
    title: "Infra & TI",
    items: ["Git & GitHub", "Deploy & CI", "Google Workspace", "Controle de acesso", "Migração de dados"],
  },
];

export const marquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind",
  "React Native",
  "Mercado Pago",
  "Open Finance",
  "MCP",
  "IA",
  "Git",
];
