/**
 * Texto dos cases (página /cases/[slug]), em capítulos de texto corrido + telas.
 *
 * Regra de ouro: só vale o que é verdade. O que ainda não foi confirmado fica
 * como "[A PREENCHER: ...]" no meio do texto e aparece na página como um campo
 * tracejado, para não ir ao ar texto inventado por engano.
 */

/** Uma tela do case. `frame: "desktop"` ou `"wide"` (16:10) para telas web (padrão: celular). */
export type Shot = { src: string; caption: string; frame?: "phone" | "desktop" | "wide" };

/** Um capítulo: título curto, parágrafos corridos e as telas que o acompanham. */
export type Chapter = { title: string; paragraphs: string[]; shots?: Shot[] };

export type CaseStudy = { chapters: Chapter[] };

export const cases: Record<string, CaseStudy> = {
  "inspecao-trem": {
    chapters: [
      {
        title: "O projeto",
        paragraphs: [
          "Um app de inspeção de linhas ferroviárias, criado do zero e usado em campo pelos técnicos. Ele precisava servir a qualquer idade, principalmente aos usuários mais velhos, carregando muita informação técnica (coordenadas, trajetos e pontos de inspeção) de fácil acesso e continuando legível sob o sol.",
          "Foi o primeiro projeto que ficou sob a minha responsabilidade. Cuidei do alinhamento do projeto e do design do app, trabalhando com os devs, o gestor e o cliente ao longo de cerca de 3 a 4 meses. Estávamos começando a adotar design tokens nos projetos, e este foi um dos primeiros a usá-los.",
        ],
        shots: [
          { src: "/projects/inspecao-trem/01-ocorrencias-ativas.png", caption: "Ocorrências ativas" },
          { src: "/projects/inspecao-trem/02-mapa-campo.png", caption: "Mapa em campo" },
        ],
      },
      {
        title: "O desafio",
        paragraphs: [
          "Para os usuários mais velhos, a interface ganhou mais contraste, botões maiores e fonte maior. O uso sob o sol pedia o mesmo cuidado: contraste, tamanho e peso da fonte e cores foram ajustados para a leitura em campo.",
          "Como havia muita informação, o mapa fica no centro, e os dados do trajeto aparecem em sheets sobre ele.",
          "Em campo, nem sempre há sinal. Mapas e conteúdos são baixados antes de o trajeto começar. Sem sinal, o app segue funcionando com um algoritmo de passos e guarda os dados no aparelho; quando a conexão volta, o upload é automático. Tags na tela mostram o estado da conexão.",
        ],
        shots: [
          { src: "/projects/inspecao-trem/05-nova-ocorrencia.png", caption: "Registro de ocorrência" },
          { src: "/projects/inspecao-trem/08-novo-elemento.png", caption: "Novo elemento" },
        ],
      },
      {
        title: "A decisão",
        paragraphs: [
          "A decisão de que mais me orgulho são os sheets sobre o mapa, que vão mostrando a distância e a quantidade de pontos percorridos pelo técnico. [A PREENCHER: por que sheets sobre o mapa, e não uma tela separada ou uma lista]",
          "[A PREENCHER: o que se perdeu com essa escolha, e uma abordagem que você considerou e não seguiu]",
        ],
        shots: [
          { src: "/projects/inspecao-trem/03-mapa-pausar-inspecao.png", caption: "Inspeção em andamento" },
          { src: "/projects/inspecao-trem/04-detalhe-bueiro.png", caption: "Detalhe do bueiro" },
        ],
      },
      {
        title: "O resultado",
        paragraphs: [
          "O app foi entregue com o mapa no centro, mostrando sempre a via e onde o técnico está. Ele sinaliza pendências já resolvidas ou não, permite registrar ocorrências e pausar ou retomar a inspeção de onde parou, e funciona offline.",
          "O app foi testado em campo pelos usuários finais e, em geral, o feedback foi bem positivo. Hoje eu mudaria muita coisa, mas, no geral, o projeto foi muito bem.",
        ],
        shots: [
          { src: "/projects/inspecao-trem/07-toast-offline.png", caption: "Aviso para baixar o percurso" },
          { src: "/projects/inspecao-trem/06-tutorial-bussola.png", caption: "Tutorial da bússola" },
        ],
      },
    ],
  },

  "banco-white-label": {
    chapters: [
      {
        title: "O projeto",
        paragraphs: [
          "Um app bancário corporativo white label, com saldo, Pix, atalhos e crédito com análise rápida. O desafio era reunir muita informação financeira numa home escura que continuasse clara e escaneável.",
          "Cuidei dos fluxos, das telas e do design system, trabalhando com os devs, os PMs e, em algumas reuniões, com o cliente final.",
        ],
        shots: [
          { src: "/projects/banco-white-label/01-home.png", caption: "Home · marca A" },
          { src: "/projects/banco-white-label/08-minimal-home.png", caption: "Home · marca B" },
        ],
      },
      {
        title: "O desafio",
        paragraphs: [
          "As homes são modulares: cada cliente personaliza a sua no próprio portal de configuração, então o que aparece primeiro segue a necessidade ou o pedido de cada um.",
          "Por ser white label, o design system segura as mudanças por variáveis. As variáveis base definem, por exemplo, como o radius de um componente se comporta, e cada cliente usa um tipo de variável ou de componente, o que define boa parte do layout.",
        ],
        shots: [
          { src: "/projects/banco-white-label/02-menu.png", caption: "Menu · marca A" },
          { src: "/projects/banco-white-label/10-minimal-menu.png", caption: "Menu · marca B" },
        ],
      },
      {
        title: "A decisão",
        paragraphs: [
          "O Pix acontece em quatro passos: valor, revisão, PIN e confirmação de sucesso. [A PREENCHER: por que a revisão vem antes do PIN, e como o fluxo trata erros (saldo insuficiente, PIN errado, chave inválida)]",
          "[A PREENCHER: uma ordem ou forma do fluxo que você considerou e não seguiu, e o que se perdeu com a escolha]",
        ],
        shots: [
          { src: "/projects/banco-white-label/03-area-pix.png", caption: "Pix · marca A" },
          { src: "/projects/banco-white-label/11-minimal-pix.png", caption: "Pix · marca B" },
          { src: "/projects/banco-white-label/05-revisao-pix.png", caption: "Revisão" },
          { src: "/projects/banco-white-label/06-comprovante.png", caption: "Comprovante" },
        ],
      },
      {
        title: "O resultado",
        paragraphs: [
          "O app foi lançado nas lojas; por sigilo de marca e de cliente, o nome não pode ser divulgado. O cliente usava um projeto legado, que foi refeito, e ficou muito satisfeito: o app novo melhorou o trabalho do dia a dia.",
          "[A PREENCHER: o que você aprendeu ou faria diferente]",
        ],
        shots: [
          { src: "/projects/banco-white-label/04-extrato.png", caption: "Extrato · marca A" },
          { src: "/projects/banco-white-label/12-minimal-extrato.png", caption: "Extrato · marca B" },
        ],
      },
    ],
  },

  "antecipacao-recebiveis": {
    chapters: [
      {
        title: "O projeto",
        paragraphs: [
          "O backoffice web de uma ferramenta de antecipação de recebíveis: gestão de colaboradores, empresas e recebíveis, com papéis e permissões. O desafio era a densidade de dados em tabelas sem perder a leitura.",
          "O projeto começou no Figma, com a biblioteca de componentes do shadcn, e depois passou para uma interface AI-first. [A PREENCHER: o que você fez de fato e com quem trabalhou]",
        ],
        shots: [
          { src: "/projects/lince/02-dashboard.png", caption: "Visão geral", frame: "wide" },
          { src: "/projects/lince/01-login.png", caption: "Acesso", frame: "wide" },
        ],
      },
      {
        title: "O desafio",
        paragraphs: [
          "Com tantos dados em tabelas, tentei reduzir ao máximo o que aparece na tela, para a pessoa escanear rápido e achar o que precisa sem sobrecarga e sem se perder. Na lista de usuários, por exemplo, há busca por nome ou e-mail, ordenação por cargo e paginação.",
          "[A PREENCHER: como a tela muda conforme o papel da pessoa (Administrador, Gerente, Analista, Operador): o que some e o que fica desabilitado]",
        ],
        shots: [
          { src: "/projects/lince/03-recebiveis.png", caption: "Gestão de recebíveis", frame: "wide" },
        ],
      },
      {
        title: "A decisão",
        paragraphs: [
          "Em vez de desenhar tela por tela, montei as telas com componentes padronizados: o projeto era muito grande, e os componentes davam facilidade e padronização. Criar um design system próprio também foi considerado, mas, pela necessidade do projeto, ficou para as próximas versões.",
          "Só na lista de usuários aparecem barra lateral de navegação, cabeçalho com avatar, abas, campo de busca, botão primário, tabela com ordenação por coluna, avatares com iniciais, badges de cargo, menu de ações por linha e paginação com contador de registros.",
        ],
        shots: [
          { src: "/projects/lince/04-kanban.png", caption: "Esteira de antecipações", frame: "wide" },
        ],
      },
      {
        title: "O resultado",
        paragraphs: [
          "A parte de interface ficou completa em 1 ano, num projeto que provavelmente levaria anos.",
          "[A PREENCHER: o que você aprendeu ou faria diferente]",
        ],
        shots: [
          { src: "/projects/lince/05-assinatura-ccb.png", caption: "Assinatura da CCB", frame: "wide" },
        ],
      },
    ],
  },

  "marketplace-veiculos-pesados": {
    chapters: [
      {
        title: "O projeto",
        paragraphs: [
          "Um marketplace de caminhões e veículos pesados repensado de ponta a ponta: redesign completo do portal público e do backoffice, para deixar busca, anúncios e a gestão das lojas mais claros e fáceis de usar.",
          "Fiz parte do processo todo, do portal público ao backoffice, num projeto também feito no modelo AI-first. O backoffice varia por tipo de acesso, do administrador da plataforma aos vendedores. [A PREENCHER: com quem trabalhou e por quanto tempo]",
        ],
        shots: [
          { src: "/projects/truckhaven/01-home.png", caption: "Home", frame: "desktop" },
          { src: "/projects/truckhaven/04-recomendados.png", caption: "Recomendados", frame: "wide" },
        ],
      },
      {
        title: "O desafio",
        paragraphs: [
          "Os pontos mais difíceis foram deixar a plataforma abrangente o suficiente, integrar a busca com o Algolia e fazer a plataforma ser atrativa para quem anuncia.",
          "[A PREENCHER: o que você fez na interface para cada um desses pontos]",
        ],
        shots: [
          { src: "/projects/truckhaven/02-comprar.png", caption: "Comprar", frame: "desktop" },
          { src: "/projects/truckhaven/05-comprar-filtros.png", caption: "Filtros", frame: "wide" },
        ],
      },
      {
        title: "A decisão",
        paragraphs: [
          "[A PREENCHER: a decisão que você tomou diante desses desafios, em uma frase]",
          "[A PREENCHER: a alternativa descartada, como você defendeu a decisão e o custo aceito]",
        ],
        shots: [
          { src: "/projects/truckhaven/03-vender.png", caption: "Vender", frame: "desktop" },
          { src: "/projects/truckhaven/08-planos-anunciar.png", caption: "Planos para anunciar", frame: "wide" },
        ],
      },
      {
        title: "O resultado",
        paragraphs: [
          "A plataforma ganhou uma interface nova e consistente: home com busca em destaque, listagem com filtros por marca, categoria, preço, câmbio e mais, páginas de veículo e de loja redesenhadas e um backoffice para anúncios, leads, planos e equipe. Tudo apoiado por um design system usado do portal ao backoffice.",
          "[A PREENCHER: evidência (redesign no ar, métrica ou feedback das lojas) e o que você aprendeu]",
        ],
        shots: [
          { src: "/projects/truckhaven/06-detalhe-veiculo.png", caption: "Detalhe do veículo", frame: "wide" },
        ],
      },
    ],
  },

  "plataforma-nutricao": {
    chapters: [
      {
        title: "O projeto",
        paragraphs: [
          "Uma ferramenta para o nutricionista montar cardápios semanais para os alunos e entregar isso numa visão simples. O produto precisava funcionar no backoffice (desktop) e, principalmente, na mão do aluno, com foco mobile-first.",
          "[A PREENCHER: o que você fez de fato e com quem trabalhou]",
        ],
        shots: [
          { src: "/projects/mealstudio-new/01-mobile-cardapio-aluno.png", caption: "Cardápio do aluno" },
        ],
      },
      {
        title: "O desafio",
        paragraphs: [
          "O produto tinha dois públicos: o nutricionista, que monta o cardápio no desktop, e o aluno, que consulta o plano no celular.",
          "[A PREENCHER: o que cada um vê, e o que mudou na visão do aluno por ser mobile-first]",
        ],
        shots: [
          { src: "/projects/mealstudio-new/03-backoffice-receitas.png", caption: "Receitas (backoffice)", frame: "wide" },
        ],
      },
      {
        title: "A decisão",
        paragraphs: ["[A PREENCHER: o que foi cortado ou adiado, por quê, e o que o usuário perdeu com o corte]"],
        shots: [
          { src: "/projects/mealstudio-new/04-backoffice-metricas.png", caption: "Métricas (backoffice)", frame: "wide" },
        ],
      },
      {
        title: "O resultado",
        paragraphs: [
          "Foi entregue um produto responsivo de ponta a ponta: um construtor de cardápio, num quadro semanal por refeição, para o nutricionista, e uma visão pública do plano para o aluno, com dias da semana, horários e receitas.",
          "[A PREENCHER: evidência (produto em uso, feedback) e o que você aprendeu]",
        ],
        shots: [
          { src: "/projects/mealstudio-new/02-web-cardapio-aluno.png", caption: "Cardápio do aluno (web)", frame: "wide" },
        ],
      },
    ],
  },
};
