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
  points: string[];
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
      points: [
        "Design de produtos web e mobile, do Discovery à implementação.",
        "Design System white-label: trocar de marca virou configuração, não redesenho.",
        "Interfaces funcionais com IA generativa, avaliando o que ela entrega.",
        "Treinamentos de UI/UX e testes com usuários para o time de dev.",
      ],
    },
    {
      kind: "estudo",
      title: "Graduação em Design Gráfico",
      place: "FAM · Faculdade de Americana",
      start: "2025-06",
      end: "2025-06",
      points: [],
    },
    {
      kind: "trabalho",
      title: "Estágio em Design Gráfico",
      place: "Garlic Mídias Criativas",
      start: "2024-05",
      end: "2024-10",
      points: [
        "Identidades visuais: logotipo, padrões e tipografia.",
        "Packs de conteúdo para Instagram, LinkedIn e Facebook.",
      ],
    },
  ] satisfies TimelineItem[],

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
};
