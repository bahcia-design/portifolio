export type Project = {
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
  /** Ano ou período do projeto (ex: "2025") */
  year?: string;
  /** Papel no projeto (ex: "UI/UX") */
  role?: string;
  /** "O que eu fiz": módulos/decisões com rótulo + descrição */
  contribution?: { label: string; text: string }[];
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
    sector: "Fintech",
    year: "2025",
    role: "UI/UX",
    description:
      "App bancário corporativo white label: uma base que recebe a identidade de diferentes instituições, reunindo saldo, Pix, cartões, crédito e análise. O desafio foi organizar muita informação financeira densa de forma clara e escaneável, num layout que troca de marca sem quebrar.",
    contribution: [
      { label: "Dashboard principal", text: "saldo consolidado, atalhos inteligentes e transações recentes, desenhado para decisão rápida." },
      { label: "Central Pix", text: "transferências instantâneas, QR Code dinâmico, chaves e favoritos, com compliance BACEN no fluxo." },
      { label: "Comprovantes", text: "confirmação visual completa, com dados da transação, trilha de auditoria e compartilhamento seguro." },
      { label: "Extrato inteligente", text: "histórico com filtros avançados, categorização automática e exportação para conciliação." },
      { label: "Customização total", text: "marca, jornadas, UX, fluxos e regras de negócio personalizáveis: uma interface modular montada conforme cada cliente." },
    ],
    outcome:
      "Uma base modular e personalizável que acelera a criação de novos parceiros: a interface se adapta à marca e à necessidade de cada cliente, encurtando o tempo de colocar um novo banco no ar.",
    tags: ["Mobile", "Fintech", "Design System"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#2DD4BF",
    carousel: {
      images: [
        "/projects/banco-white-label/01-home.png",
        "/projects/banco-white-label/08-minimal-home.png",
        "/projects/banco-white-label/09-minimal-credito.png",
        "/projects/banco-white-label/02-menu.png",
        "/projects/banco-white-label/10-minimal-menu.png",
        "/projects/banco-white-label/03-area-pix.png",
        "/projects/banco-white-label/11-minimal-pix.png",
        "/projects/banco-white-label/04-extrato.png",
        "/projects/banco-white-label/12-minimal-extrato.png",
        "/projects/banco-white-label/05-revisao-pix.png",
        "/projects/banco-white-label/06-comprovante.png",
        "/projects/banco-white-label/07-contestacao-med.png",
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
      "Como impacto, foi entregue um app com o mapa no centro: mostra sempre a via e onde o técnico está, sinaliza pendências já resolvidas ou não, e deixa registrar ocorrências e pausar ou retomar a inspeção de onde parou. Tudo pensado com foco em acessibilidade e leitura rápida.",
    tags: ["Mobile", "UX/UI", "Acessibilidade"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#3B82F6",
    carousel: {
      images: [
        "/projects/inspecao-trem/01-ocorrencias-ativas.png",
        "/projects/inspecao-trem/02-mapa-campo.png",
        "/projects/inspecao-trem/03-mapa-pausar-inspecao.png",
        "/projects/inspecao-trem/04-detalhe-bueiro.png",
        "/projects/inspecao-trem/05-nova-ocorrencia.png",
        "/projects/inspecao-trem/06-tutorial-bussola.png",
        "/projects/inspecao-trem/07-toast-offline.png",
        "/projects/inspecao-trem/08-novo-elemento.png",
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
      src: "/projects/lince/02-dashboard.png",
      alt: "Antecipação de recebíveis · login, dashboard e pipeline de crédito",
    },
    carousel: {
      images: [
        "/projects/lince/01-login.png",
        "/projects/lince/02-dashboard.png",
        "/projects/lince/03-recebiveis.png",
        "/projects/lince/04-kanban.png",
        "/projects/lince/05-assinatura-ccb.png",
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
      "Como impacto, a plataforma ganhou uma interface nova e consistente: home com busca em destaque, listagem com filtros ricos (marca, categoria, preço, câmbio e mais), páginas de veículo e de loja repaginadas e um backoffice completo para anúncios, leads, planos e equipe. Tudo apoiado por um design system que mantém a experiência coerente do público ao administrativo.",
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
        "/projects/truckhaven/04-recomendados.png",
        "/projects/truckhaven/05-comprar-filtros.png",
        "/projects/truckhaven/06-detalhe-veiculo.png",
        "/projects/truckhaven/07-pagina-loja.png",
        "/projects/truckhaven/08-planos-anunciar.png",
        "/projects/truckhaven/09-sobre.png",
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
      "Como impacto, foi entregue um produto responsivo de ponta a ponta: um construtor de cardápio (quadro semanal por refeição) para o nutricionista e uma visão pública do plano para o aluno, com dias da semana, horários e receitas fáceis de navegar. A mesma identidade elegante se mantém do desktop ao celular.",
    tags: ["Mobile-first", "Web", "UX/UI"],
    bg: "#17100C",
    fg: "#F6F1E8",
    accent: "#E0A458",
    responsive: {
      web: "/projects/mealstudio-new/02-web-cardapio-aluno.png",
      mobile: "/projects/mealstudio-new/01-mobile-cardapio-aluno.png",
      alt: "Plataforma de nutrição · cardápio semanal do aluno",
    },
  },
];
