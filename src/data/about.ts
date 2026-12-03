/**
 * Conteúdo da página /sobre. Tudo aqui vem do currículo (Currículo Designer.pdf).
 * Datas em "AAAA-MM"; `end` vazio = até hoje.
 */

export type TimelineKind = "trabalho" | "estudo";

export type TimelineItem = {
  kind: TimelineKind;
  title: string;
  place: string;
  start: string;
  end?: string;
  /** Rótulo curto para a régua do tempo */
  short: string;
  points: string[];
  /** Destaque visual: a fase de mídias digitais ganha um tratamento próprio */
  digital?: boolean;
};

export const about = {
  intro: [
    "Sou Product Designer com formação em Design Gráfico. Desenho produtos web e mobile de alta complexidade, como sistemas de missão crítica e aplicações para o setor financeiro, do Discovery até a validação com o time de desenvolvimento.",
    "Comecei nas mídias digitais, criando identidades visuais e conteúdo para redes sociais. Hoje trabalho num fluxo AI-first: além de prototipar, construo interfaces funcionais com IA generativa e avalio criticamente o que ela entrega.",
  ],

  timeline: [
    {
      kind: "trabalho",
      title: "Designer UI/UX",
      place: "Globals",
      start: "2025-01",
      short: "Globals",
      points: [
        "Respondo pelo design dos produtos web e mobile, do Discovery ao acompanhamento da implementação.",
        "Estruturei o Design System de um produto white-label: trocar de marca virou ajuste de configuração, não redesenho de telas.",
        "Construo interfaces funcionais com IA generativa e avalio o que ela gera: usabilidade, aderência ao Design System e requisitos.",
        "Estruturei e conduzi treinamentos internos de UI/UX e de testes com usuários para os desenvolvedores.",
      ],
    },
    {
      kind: "estudo",
      title: "Graduação em Design Gráfico",
      place: "FAM · Faculdade de Americana",
      start: "2025-06",
      end: "2025-06",
      short: "Graduação",
      points: [],
    },
    {
      kind: "estudo",
      title: "Introdução ao Design de Interação (UX/UI)",
      place: "TIC em Trilhas",
      start: "2025-01",
      end: "2025-01",
      short: "Curso UX/UI",
      points: [],
    },
    {
      kind: "trabalho",
      title: "Estágio em Design Gráfico",
      place: "Garlic Mídias Criativas",
      start: "2024-05",
      end: "2024-10",
      short: "Garlic",
      digital: true,
      points: [
        "Identidades visuais completas: logotipo, padrões visuais e tipografia.",
        "Materiais para redes sociais: packs para LinkedIn, Instagram e Facebook.",
      ],
    },
  ] satisfies TimelineItem[],

  /** Época de mídias digitais: os formatos com que trabalhei (Garlic). */
  digital: {
    title: "A base: mídias digitais",
    text: "Antes do produto, vieram a marca e a rede social. No estágio na Garlic Mídias Criativas, criei identidades visuais completas e packs de conteúdo para três redes.",
    formats: [
      { label: "Identidade visual", detail: "logotipo · padrões · tipografia", ratio: "1 / 1" },
      { label: "Instagram", detail: "pack de posts", ratio: "4 / 5" },
      { label: "LinkedIn", detail: "pack de posts", ratio: "1.91 / 1" },
      { label: "Facebook", detail: "pack de posts", ratio: "1.91 / 1" },
    ],
  },

  skills: [
    {
      group: "Product Design e UX",
      items: ["Discovery", "Requisitos", "Jornadas e fluxos", "Arquitetura de informação", "Protótipos", "Testes com usuários"],
    },
    {
      group: "UI e Design System",
      items: ["Componentes e variantes", "Tokens e temas", "White-label e multimarca", "shadcn/ui", "Handoff"],
    },
    {
      group: "IA aplicada a produto",
      items: ["Claude", "Lovable", "Figma", "Avaliação crítica do que a IA gera"],
    },
    {
      group: "Colaboração técnica",
      items: ["HTML e CSS", "APIs REST", "BDD", "Critérios de aceite", "Scrum"],
    },
  ],

  studying: {
    title: "Linguagem Secreta (Rian Dutra)",
    detail: "Psicologia aplicada ao design, marketing e negócio · em andamento",
  },
};
