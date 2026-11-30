/**
 * Case completo de um projeto (página /cases/[slug]).
 *
 * Regra de ouro: só vale o que é verdade. Tudo que ainda não foi confirmado
 * fica como "[A PREENCHER: ...]" e aparece na página como um campo tracejado,
 * para não ir ao ar texto inventado por engano.
 */
export type CaseStudy = {
  /** O argumento que este case sustenta (ex: "Sei trabalhar dentro de uma restrição real") */
  argument: string;
  /** Meu papel e o que eu fiz de fato */
  role: string[];
  /** Contexto e problema */
  context: string;
  /** Restrições reais e a decisão de interface que cada uma gerou */
  constraints: { constraint: string; decision: string }[];
  /** Alternativas que existiam e por que ficaram de fora */
  alternatives: { option: string; why: string }[];
  /** A decisão central, dita em voz alta, com o custo aceito */
  decision: { chosen: string; because: string; tradeoff: string };
  /** O que foi entregue (fato, sem adjetivo) */
  delivered: string[];
  /** Evidência: testes, feedback, adoção, implementação. Só o que existe */
  evidence: string[];
  /** O que aprendi / o que faria diferente */
  learning: string;
  /** Telas do case, com legenda */
  gallery: { src: string; caption: string }[];
};

export type Project = {
  /** Case completo (opcional): habilita o botão "Ver case" e a página própria */
  caseStudy?: CaseStudy;
  /** Slug único, usado como id/âncora */
  slug: string;
  /** Título em destaque (esquerda) */
  title: string;
  /** Frase curta de apoio */
  subtitle: string;
  /** Descrição / contexto */
  description: string;
  /** Setor (ex: "Engenharia e Construção") */
  sector?: string;
  /** Cliente final (opcional) */
  client?: string;
  /** Desafio(s) — problema */
  challenge?: string[];
  /** Solução(ões) */
  solution?: string[];
  /** Impacto(s) / resultado */
  impact?: string[];
  /** Solução + impacto em um parágrafo só (alternativa aos bullets) */
  outcome?: string;
  /** Tags para o filtro futuro */
  tags: string[];
  /** Cor de fundo da seção */
  bg: string;
  /** Cor do texto sobre o fundo */
  fg: string;
  /** Cor de destaque (títulos, detalhes) */
  accent: string;
  /** Mídia à direita: imagem ou vídeo (defina depois) */
  media?: {
    type: "image" | "video";
    src: string;
    alt?: string;
  };
  /** Protótipo do Figma embutido (iframe) à direita — tem prioridade sobre `media` */
  figmaEmbed?: string;
  /** Simulação de uso do app: telas reais em autoplay (tem prioridade sobre tudo) */
  appDemo?: {
    frames: {
      src?: string;
      component?: "home" | "trem" | "mapa";
      tap?: { x: number; y: number };
      enter?: "push" | "modal" | "fade";
      hold?: number;
    }[];
  };
  /** Projeto desktop/web: mostra numa moldura de navegador (em vez do celular) */
  desktop?: { src: string; alt?: string };
  /** Projeto responsivo: mostra web (navegador) + mobile (celular) lado a lado */
  responsive?: { web: string; mobile: string; alt?: string };
  /** Carrossel de telas (imagens) no celular — passa sozinho, em loop */
  carousel?: { images: string[] };
};

export const projects: Project[] = [
  {
    slug: "banco-white-label",
    title: "Banco white label",
    subtitle: "Crédito corporativo simplificado",
    description:
      "App bancário corporativo white label: saldo, Pix, atalhos e crédito com análise rápida. Desafio: reunir muita informação financeira numa home escura, clara e escaneável.",
    tags: ["Mobile", "Fintech", "Design System"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#2DD4BF",
    carousel: {
      images: [
        "/projects/globals/01-home.png",
        "/projects/globals/02-menu.png",
        "/projects/globals/03-area-pix.png",
        "/projects/globals/04-valor.png",
        "/projects/globals/05-revisao.png",
        "/projects/globals/06-pin.png",
        "/projects/globals/07-sucesso.png",
        "/projects/globals/08-pagar.png",
      ],
    },
  },
  {
    slug: "inspecao-trem",
    title: "Inspeção de trem",
    subtitle: "Inspeção de linhas ferroviárias, em campo e offline",
    sector: "Engenharia e Construção",
    description:
      "Desenhar um app de inspeção ferroviária para uso em campo: simples e legível sob sol forte, para um público mais velho, mesmo carregando muita informação técnica como coordenadas, trajetos e pontos de inspeção.",
    outcome:
      "Foi entregue um app com o mapa no centro: mostra sempre a via e onde o técnico está, sinaliza pendências já resolvidas ou não, e deixa registrar ocorrências e pausar ou retomar a inspeção de onde parou. Tudo pensado com foco em acessibilidade e leitura rápida.",
    caseStudy: {
      argument: "Sei trabalhar dentro de uma restrição real",
      role: [
        "Cuidei do alinhamento do projeto e do design do app.",
        "Projeto criado do zero. Estávamos começando a adotar design tokens nos projetos, e este foi um dos primeiros a usá-los.",
        "[A PREENCHER: com quem trabalhou (devs, gestor, cliente) e por quanto tempo]",
      ],
      context:
        "Um app de inspeção de linhas ferroviárias, criado do zero e usado em campo pelos técnicos. Ele precisava servir a qualquer idade, principalmente aos usuários mais velhos, carregando muita informação técnica (coordenadas, trajetos e pontos de inspeção) de fácil acesso e continuando legível sob o sol.",
      constraints: [
        {
          constraint: "Qualquer idade, principalmente os usuários mais velhos",
          decision:
            "[A PREENCHER: o que mudou na interface por causa disso — tamanho dos alvos de toque, vocabulário, quantidade de passos]",
        },
        {
          constraint: "Muita informação, de acesso fácil",
          decision:
            "[A PREENCHER: como a informação foi priorizada — mapa no centro, o que ficou em camadas]",
        },
        {
          constraint: "Uso sob o sol",
          decision:
            "[A PREENCHER: o que mudou na interface por causa disso — contraste, tamanho e peso de fonte]",
        },
        {
          constraint: "Trabalho sem sinal (offline)",
          decision:
            "[A PREENCHER: como o app mostra o estado offline e o que continua funcionando]",
        },
      ],
      alternatives: [
        {
          option: "[A PREENCHER: uma abordagem que você considerou e não seguiu]",
          why: "[A PREENCHER: por que ficou de fora]",
        },
      ],
      decision: {
        chosen: "[A PREENCHER: a decisão central do case, em uma frase]",
        because: "[A PREENCHER: o motivo]",
        tradeoff: "[A PREENCHER: o que se perdeu ao escolher isso]",
      },
      delivered: [
        "Mapa no centro do app, mostrando sempre a via e onde o técnico está.",
        "Sinalização de pendências já resolvidas ou não.",
        "Registro de ocorrências.",
        "Pausar e retomar a inspeção de onde parou.",
        "Design tokens aplicados no app, um dos primeiros projetos a adotá-los.",
      ],
      evidence: [
        "Houve testes do app e, em geral, o feedback foi bem positivo.",
        "[A PREENCHER: detalhes do teste — quem testou, onde e o que apareceu de específico, ou um comentário real]",
      ],
      learning:
        "[A PREENCHER: o que você aprendeu ou faria diferente]",
      gallery: [
        { src: "/projects/trem/01-mapa.png", caption: "Mapa" },
        { src: "/projects/trem/02-ocorrencia.png", caption: "Registro de ocorrência" },
        { src: "/projects/trem/03-novo-elemento.png", caption: "Novo elemento" },
        { src: "/projects/trem/04-inspecao.png", caption: "Inspeção" },
        { src: "/projects/trem/05-gestao.png", caption: "Gestão" },
      ],
    },
    tags: ["Mobile", "UX/UI", "Acessibilidade"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#3B82F6",
    carousel: {
      images: [
        "/projects/trem/01-mapa.png",
        "/projects/trem/02-ocorrencia.png",
        "/projects/trem/03-novo-elemento.png",
        "/projects/trem/04-inspecao.png",
        "/projects/trem/05-gestao.png",
      ],
    },
  },
  {
    slug: "antecipacao-recebiveis",
    title: "Antecipação de recebíveis",
    subtitle: "Backoffice de gestão de usuários e recebíveis",
    description:
      "Painel web (backoffice) de uma ferramenta de antecipação de recebíveis: gestão de colaboradores, empresas e recebíveis, com papéis e permissões. Desafio: densidade de dados em tabelas sem perder a leitura.",
    tags: ["Web", "Backoffice", "Design System"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#2DD4BF",
    desktop: {
      src: "/projects/backoffice/01-cadastrados.png",
      alt: "Backoffice · gestão de usuários",
    },
    carousel: {
      images: [
        "/projects/backoffice/01-cadastrados.png",
        "/projects/backoffice/01-dash.png",
      ],
    },
  },
  {
    slug: "marketplace-veiculos-pesados",
    title: "Marketplace de veículos pesados",
    subtitle: "Compra e venda de caminhões e veículos pesados",
    sector: "Marketplace automotivo",
    description:
      "Repensar de ponta a ponta um marketplace de caminhões e veículos pesados: um redesign completo do portal público e do backoffice, deixando busca, anúncios e a gestão das lojas mais claros e fáceis de usar.",
    outcome:
      "A plataforma ganhou uma interface nova e consistente: home com busca em destaque, listagem com filtros ricos (marca, categoria, preço, câmbio e mais), páginas de veículo e de loja repaginadas e um backoffice completo para anúncios, leads, planos e equipe. Tudo apoiado por um design system que mantém a experiência coerente do público ao administrativo.",
    tags: ["Web", "UX/UI", "Redesign"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#F5851F",
    desktop: {
      src: "/projects/truckhaven/01-home.png",
      alt: "Marketplace de veículos pesados · portal público",
    },
    carousel: {
      images: [
        "/projects/truckhaven/01-home.png",
        "/projects/truckhaven/02-comprar.png",
        "/projects/truckhaven/03-vender.png",
      ],
    },
  },
  {
    slug: "plataforma-nutricao",
    title: "Plataforma de nutrição",
    subtitle: "Cardápios de nutrição, do backoffice ao celular do aluno",
    sector: "Nutrição · SaaS",
    description:
      "Desenhar uma ferramenta para o nutricionista montar cardápios semanais para os alunos e entregar isso numa visão simples e bonita. O produto precisava funcionar no backoffice (desktop) e, principalmente, na mão do aluno, com foco mobile-first.",
    outcome:
      "Foi entregue um produto responsivo de ponta a ponta: um construtor de cardápio (quadro semanal por refeição) para o nutricionista e uma visão pública do plano para o aluno, com dias da semana, horários e receitas fáceis de navegar. A mesma identidade elegante se mantém do desktop ao celular.",
    tags: ["Mobile-first", "Web", "UX/UI"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#E0A458",
    responsive: {
      web: "/projects/mealstudio/web-01-cardapio.png",
      mobile: "/projects/mealstudio/mob-01-cardapio.png",
      alt: "Plataforma de nutrição · cardápio semanal do aluno",
    },
  },
];
