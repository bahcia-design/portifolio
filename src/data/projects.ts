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
  /** Telas do case, com legenda. `frame: "desktop"` para telas web (padrão: celular) */
  gallery: { src: string; caption: string; frame?: "phone" | "desktop" }[];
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
    caseStudy: {
      argument: "Sei desenhar um fluxo",
      role: [
        "Cuidei dos fluxos, das telas e do design system.",
        "Trabalhei com os devs, os PMs e, em algumas reuniões, com o cliente final.",
      ],
      context:
        "Um app bancário corporativo white label, com saldo, Pix, atalhos e crédito com análise rápida. O desafio era reunir muita informação financeira numa home escura que continuasse clara e escaneável.",
      constraints: [
        {
          constraint: "Muita informação financeira numa home só",
          decision:
            "As homes são modulares e o cliente personaliza no próprio portal de configuração, então o que aparece primeiro segue a necessidade ou o pedido de cada cliente.",
        },
        {
          constraint: "Produto white label",
          decision:
            "O design system segura as mudanças por variáveis. As variáveis base definem, por exemplo, como o radius de um componente se comporta, e cada cliente usa um tipo de variável ou de componente, o que define boa parte do layout.",
        },
        {
          constraint: "Transferir dinheiro sem erro",
          decision:
            "[A PREENCHER: por que a revisão vem antes do PIN e como o fluxo trata erros (saldo insuficiente, PIN errado, chave inválida)]",
        },
      ],
      alternatives: [
        {
          option: "[A PREENCHER: uma ordem ou forma do fluxo de Pix que você considerou e não seguiu]",
          why: "[A PREENCHER: por que ficou de fora]",
        },
      ],
      decision: {
        chosen: "[A PREENCHER: a decisão central do fluxo, em uma frase]",
        because: "[A PREENCHER: o motivo]",
        tradeoff: "[A PREENCHER: o que se perdeu ao escolher isso]",
      },
      delivered: [
        "Home com saldo, Pix, atalhos e crédito.",
        "Fluxo de Pix em quatro passos: valor, revisão, PIN e confirmação de sucesso.",
        "Tela de pagamento.",
        "Homes modulares, personalizáveis pelo cliente no portal de configuração.",
        "Design system por variáveis, para atender a clientes diferentes.",
      ],
      evidence: [
        "O app foi lançado nas lojas. Por sigilo de marca e de cliente, o nome não pode ser divulgado.",
        "O cliente ficou muito satisfeito: usava um projeto legado, que foi refeito, e o app novo melhorou o trabalho do dia a dia dele.",
      ],
      learning: "[A PREENCHER: o que você aprendeu ou faria diferente]",
      gallery: [
        { src: "/projects/globals/01-home.png", caption: "Home" },
        { src: "/projects/globals/03-area-pix.png", caption: "Área Pix" },
        { src: "/projects/globals/04-valor.png", caption: "1 · Valor" },
        { src: "/projects/globals/05-revisao.png", caption: "2 · Revisão" },
        { src: "/projects/globals/06-pin.png", caption: "3 · PIN" },
        { src: "/projects/globals/07-sucesso.png", caption: "4 · Sucesso" },
      ],
    },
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
        "Foi o primeiro projeto que ficou sob a minha responsabilidade.",
        "Trabalhei com os devs, o gestor e o cliente, ao longo de cerca de 3 a 4 meses.",
      ],
      context:
        "Um app de inspeção de linhas ferroviárias, criado do zero e usado em campo pelos técnicos. Ele precisava servir a qualquer idade, principalmente aos usuários mais velhos, carregando muita informação técnica (coordenadas, trajetos e pontos de inspeção) de fácil acesso e continuando legível sob o sol.",
      constraints: [
        {
          constraint: "Qualquer idade, principalmente os usuários mais velhos",
          decision: "Mais contraste, botões maiores e fonte maior.",
        },
        {
          constraint: "Muita informação, de acesso fácil",
          decision:
            "O mapa fica no centro, e as informações do trajeto aparecem em sheets sobre ele, como a distância e a quantidade de pontos já percorridos.",
        },
        {
          constraint: "Uso sob o sol",
          decision: "Contraste, tamanho e peso da fonte e cores, todos ajustados para a leitura em campo.",
        },
        {
          constraint: "Trabalho sem sinal (offline)",
          decision:
            "Mapas e conteúdos são baixados antes de o trajeto começar. Sem sinal, o app segue funcionando com um algoritmo de passos e guarda os dados no aparelho; quando a conexão volta, o upload é automático. Tags na tela mostram o estado da conexão.",
        },
      ],
      alternatives: [
        {
          option: "[A PREENCHER: uma abordagem que você considerou e não seguiu]",
          why: "[A PREENCHER: por que ficou de fora]",
        },
      ],
      decision: {
        chosen:
          "Sheets sobre o mapa que vão mostrando a distância e a quantidade de pontos percorridos pelo técnico.",
        because: "[A PREENCHER: por que sheets sobre o mapa, e não uma tela separada ou uma lista]",
        tradeoff: "[A PREENCHER: o que se perdeu com isso — ex: parte do mapa fica coberta]",
      },
      delivered: [
        "Mapa no centro do app, mostrando sempre a via e onde o técnico está.",
        "Sheets sobre o mapa com a distância e os pontos já percorridos.",
        "Sinalização de pendências já resolvidas ou não.",
        "Registro de ocorrências.",
        "Pausar e retomar a inspeção de onde parou.",
        "Funcionamento offline, com mapas baixados antes do trajeto e upload automático quando a conexão volta.",
        "Design tokens aplicados no app, um dos primeiros projetos a adotá-los.",
      ],
      evidence: [
        "O app foi testado em campo pelos usuários finais e, em geral, o feedback foi bem positivo.",
      ],
      learning:
        "Foi o primeiro projeto que ficou sob a minha responsabilidade, e hoje eu mudaria muita coisa. Mesmo assim, no geral, o projeto foi muito bem.",
      gallery: [
        { src: "/projects/trem/01-mapa.png", caption: "Mapa" },
        { src: "/projects/trem/02-mapa-sheet.png", caption: "Sheet do trajeto" },
        { src: "/projects/trem/02-mapa-legenda.png", caption: "Sheet do trecho e legenda" },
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
    caseStudy: {
      argument: "Penso em componentes, não em telas soltas",
      role: [
        "O projeto começou no Figma, com a biblioteca de componentes do shadcn, e depois passou para uma interface AI-first.",
        "[A PREENCHER: o que você fez de fato (telas, componentes, regras de permissão) e com quem trabalhou]",
      ],
      context:
        "O backoffice web de uma ferramenta de antecipação de recebíveis: gestão de colaboradores, empresas e recebíveis, com papéis e permissões. O desafio era a densidade de dados em tabelas sem perder a leitura.",
      constraints: [
        {
          constraint: "Muitos dados em tabelas",
          decision:
            "Reduzi ao máximo a quantidade de dados em tela, para a pessoa escanear rápido, achar o que precisa sem sobrecarga de informação e sem se perder. Na lista de usuários, por exemplo: busca por nome ou e-mail, ordenação por cargo e paginação.",
        },
        {
          constraint: "Papéis e permissões diferentes",
          decision:
            "[A PREENCHER: como a interface muda conforme o papel — o que some, o que fica desabilitado]",
        },
      ],
      alternatives: [
        {
          option: "Desenhar tela por tela.",
          why: "o projeto era muito grande, e montar com componentes trazia mais facilidade e padronização.",
        },
        {
          option: "Criar um design system próprio.",
          why: "foi considerado, mas, pela necessidade do projeto, ficou para as próximas versões.",
        },
      ],
      decision: {
        chosen: "Montar as telas com componentes padronizados, em vez de desenhar cada tela do zero.",
        because: "O projeto era muito grande, e os componentes davam facilidade e padronização.",
        tradeoff: "O design system próprio ficou para as próximas versões.",
      },
      delivered: [
        "Gestão de colaboradores, empresas e recebíveis.",
        "Papéis e permissões.",
        "Telas montadas com componentes padronizados. Na lista de usuários aparecem: barra lateral de navegação, cabeçalho com avatar, abas, campo de busca, botão primário, tabela com ordenação por coluna, avatares com iniciais, badges de cargo, menu de ações por linha e paginação com contador de registros.",
      ],
      evidence: [
        "A parte de interface ficou completa em 1 ano, num projeto que provavelmente levaria anos.",
      ],
      learning: "[A PREENCHER: o que você aprendeu ou faria diferente]",
      gallery: [
        { src: "/projects/backoffice/01-cadastrados.png", caption: "Usuários cadastrados", frame: "desktop" },
        // [A PREENCHER: mais telas — o 01-dash.png está vazio (só o menu lateral)]
      ],
    },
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
    caseStudy: {
      argument: "Sei defender uma decisão",
      role: [
        "Fiz parte do processo todo, do portal público ao backoffice.",
        "Este projeto também foi feito no modelo AI-first.",
        "[A PREENCHER: com quem trabalhou (devs, PMs, cliente) e por quanto tempo]",
      ],
      context:
        "Um marketplace de caminhões e veículos pesados repensado de ponta a ponta: redesign completo do portal público e do backoffice, para deixar busca, anúncios e a gestão das lojas mais claros e fáceis de usar.",
      constraints: [
        {
          constraint: "Deixar a plataforma abrangente o suficiente",
          decision: "[A PREENCHER: o que você fez na interface para isso — o que entrou e o que ficou de fora]",
        },
        {
          constraint: "Integração com o Algolia",
          decision: "[A PREENCHER: o que essa integração mudou na busca e nos filtros da interface]",
        },
        {
          constraint: "A plataforma precisava ser atrativa para os anúncios",
          decision: "[A PREENCHER: o que você fez para atrair quem anuncia (ex: página do anúncio, da loja, destaque)]",
        },
      ],
      alternatives: [
        {
          option: "[A PREENCHER: a alternativa que você descartou na decisão mais difícil do projeto]",
          why: "[A PREENCHER: por que ficou de fora]",
        },
      ],
      decision: {
        chosen: "[A PREENCHER: a decisão que você tomou diante desses desafios (abrangência, Algolia, atrair anúncios), em uma frase]",
        because: "[A PREENCHER: o motivo e como você defendeu]",
        tradeoff: "[A PREENCHER: o custo que foi aceito]",
      },
      delivered: [
        "Home com busca em destaque.",
        "Listagem com filtros por marca, categoria, preço, câmbio e mais.",
        "Páginas de veículo e de loja redesenhadas.",
        "Backoffice para anúncios, leads, planos e equipe, com acesso por tipo de usuário, do administrador da plataforma aos vendedores.",
        "Design system usado do portal público ao backoffice.",
      ],
      evidence: [
        "[A PREENCHER: o que existe de evidência — redesign no ar, métrica, feedback das lojas. Se não houver, esta seção sai]",
      ],
      learning: "[A PREENCHER: o que você aprendeu ou faria diferente]",
      gallery: [
        { src: "/projects/truckhaven/01-home.png", caption: "Home", frame: "desktop" },
        { src: "/projects/truckhaven/02-comprar.png", caption: "Comprar", frame: "desktop" },
        { src: "/projects/truckhaven/03-vender.png", caption: "Vender", frame: "desktop" },
      ],
    },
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
    caseStudy: {
      argument: "Sei priorizar e cortar escopo",
      role: [
        "[A PREENCHER: o que você fez de fato (construtor do nutricionista, visão do aluno) e com quem trabalhou]",
      ],
      context:
        "Uma ferramenta para o nutricionista montar cardápios semanais para os alunos e entregar isso numa visão simples. O produto precisava funcionar no backoffice (desktop) e, principalmente, na mão do aluno, com foco mobile-first.",
      constraints: [
        {
          constraint: "O aluno usa no celular",
          decision:
            "[A PREENCHER: o que mudou na visão do aluno por ser mobile-first — navegação por dia, tamanho, o que ficou de fora no celular]",
        },
        {
          constraint: "Dois públicos: nutricionista e aluno",
          decision:
            "[A PREENCHER: o que cada um vê e por que as duas visões são diferentes]",
        },
      ],
      alternatives: [
        {
          option: "[A PREENCHER: uma funcionalidade que foi cortada ou adiada]",
          why: "[A PREENCHER: por que saiu e o que entrou no lugar]",
        },
      ],
      decision: {
        chosen: "[A PREENCHER: o corte de escopo central, em uma frase]",
        because: "[A PREENCHER: o motivo]",
        tradeoff: "[A PREENCHER: o que o usuário perdeu com o corte]",
      },
      delivered: [
        "Construtor de cardápio para o nutricionista, num quadro semanal por refeição.",
        "Visão pública do plano para o aluno, com dias da semana, horários e receitas.",
        "Produto responsivo, do desktop ao celular.",
      ],
      evidence: [
        "[A PREENCHER: o que existe de evidência — produto em uso, número de alunos, feedback. Se não houver, esta seção sai]",
      ],
      learning: "[A PREENCHER: o que você aprendeu ou faria diferente]",
      gallery: [
        { src: "/projects/mealstudio/mob-01-cardapio.png", caption: "Cardápio do aluno (celular)" },
        { src: "/projects/mealstudio/web-01-cardapio.png", caption: "Receita (web)", frame: "desktop" },
      ],
    },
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
