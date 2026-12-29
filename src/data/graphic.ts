/**
 * Projetos de design gráfico (secundários). Os textos resumem os relatórios que acompanham cada
 * arquivo. Colegas de grupo não são citados pelo nome.
 */
export type Piece = { src: string; alt: string; w: number; h: number };

export type GraphicWork = {
  title: string;
  meta: string;
  text?: string;
  /** Imagem da miniatura na home, quando a primeira peça não é a melhor. */
  thumb?: string;
  /** Telas de celular, mostradas lado a lado. */
  screens?: Piece[];
  pieces: Piece[];
};

const img = (name: string, alt: string, w: number, h: number): Piece => ({
  src: `/design/${name}.webp`,
  alt,
  w,
  h,
});

/** Âncora de cada projeto na página /design-grafico. */
export const workId = (w: GraphicWork) => w.pieces[0].src.replace(/^.*\/|\.webp$/g, "");

export const graphicWorks: GraphicWork[] = [
  {
    title: "Artes internas",
    meta: "Em paralelo ao produto",
    text: "Artes para redes sociais, papelada interna (papel timbrado, pastas), artes internas, newsletters e diversas apresentações sobre UI/UX para treinamentos.",
    pieces: [img("globals-salas", "Arte para as divisórias de vidro das salas da Globals", 1600, 980)],
  },
  {
    title: "FEI, app de gestão financeira",
    thumb: "/design/fei-telas-1.webp",
    meta: "UX/UI e identidade · Figma · Trabalho em grupo",
    text: "Facilidade em Economizar e Investir: app de finanças pessoais, da pesquisa (80 respostas e 9 entrevistas) ao protótipo de alta fidelidade. O teste de usabilidade com 25 pessoas levou, entre outros ajustes, a uma aba de acessibilidade.",
    pieces: [
      img("fei-logo", "Logo final do FEI", 1600, 900),
      img("fei-logo-processo", "Rascunhos e variações do logo", 1600, 900),
      img("fei-guia", "Guia de estilos: cores e tipografia", 1600, 900),
      img("fei-rabiscos", "Rabiscoframes das primeiras telas", 1600, 900),
    ],
    screens: [
      img("fei-abertura", "Tela de abertura com o logo", 487, 1102),
      img("fei-boas-vindas-1", "Boas-vindas: lugares com preços acessíveis", 578, 1279),
      img("fei-boas-vindas-2", "Boas-vindas: conectar contas e cartões", 573, 1279),
      img("fei-boas-vindas-3", "Boas-vindas: planos e metas", 573, 1279),
      img("fei-inicio", "Início: saldo, contas e despesas", 697, 1555),
      img("fei-extrato", "Extrato mensal", 680, 1555),
      img("fei-gastos", "Gráfico de gastos", 680, 1555),
      img("fei-cofrinho", "Cofrinho: metas de economia", 720, 1573),
      img("fei-busca", "Busca de funções", 720, 1584),
      img("fei-recomendacoes", "Recomendações de lugares no mapa", 548, 1961),
      img("fei-educacao", "Conteúdos de educação financeira", 665, 1491),
      img("fei-menu", "Menu do perfil", 662, 1495),
    ],
  },
  {
    title: "Sinalização da FAM",
    meta: "Sinalização · Trabalho em grupo",
    text: "Sistema de sinalização para a Faculdade de Americana: uma cor por bloco, tipografia Helvetica, pictogramas próprios e placas indicativas, de identificação (com braille) e de advertência, com alturas definidas pelo cone visual.",
    pieces: [
      img("sinal-capa", "Capa do projeto de sinalização", 1600, 900),
      img("sinal-pictogramas", "Pictogramas dos ambientes", 1600, 900),
      img("sinal-placas", "Placas indicativas por bloco", 1600, 900),
      img("sinal-diretorio", "Mapa diretório das portarias", 1600, 900),
      img("sinal-identificacao", "Placas de identificação com braille", 1600, 900),
      img("sinal-advertencia", "Placas de advertência", 1600, 900),
    ],
  },
  {
    title: "Rose Care",
    meta: "Marca e anúncio",
    text: "Marca e anúncio para um hidratante em gel. O azul escuro remete à tecnologia e o verde claro à natureza e ao frescor.",
    pieces: [
      img("rose-anuncio", "Anúncio do hidratante Rose Care", 1280, 1600),
      img("rose-marca", "Logotipo e cores da Rose Care", 1280, 1600),
    ],
  },
  {
    title: "Anúncios de refrigerante",
    meta: "Estudo de cores · Illustrator e Photoshop · Trabalho em grupo",
    text: "Dois anúncios para o mesmo refrigerante de laranja: um com cores complementares (azul) e outro com cores análogas (tons de laranja, em clima de praia).",
    pieces: [
      img("it-complementares", "Anúncio com cores complementares", 1133, 1601),
      img("it-analogas", "Anúncio com cores análogas", 1131, 1601),
    ],
  },
  {
    title: "Exposição Semana Di Arte",
    meta: "Folder",
    text: "Folder dobrável para uma exposição sobre Di Cavalcanti.",
    pieces: [img("folder-di-cavalcanti", "Mockup do folder da exposição", 1600, 1200)],
  },
  {
    title: "Cartaz de cinema",
    meta: "Estudo de cartaz",
    pieces: [img("cartaz-dragao", "Estudo de cartaz do filme How to Train Your Dragon", 900, 1600)],
  },
  {
    title: "Edição de foto",
    meta: "Curvas e níveis · Trabalho em dupla",
    text: "Antes e depois de duas fotos, com sombras intensificadas e luzes pontuais para criar uma sensação de suspense.",
    pieces: [
      img("foto-curvas", "Edição em curvas, antes e depois", 1600, 900),
      img("foto-niveis", "Edição em níveis, antes e depois", 1600, 900),
    ],
  },
  {
    title: "Modelagem 3D",
    meta: "Hexagon, SketchUp e Kerkythea · Trabalho em dupla",
    text: "Caneca modelada e texturizada, um celular em SketchUp e a renderização de uma caminhonete (modelo fornecido em aula; materiais e iluminação nossos).",
    pieces: [
      img("3d-caneca-1", "Caneca em 3D, primeira vista", 1601, 906),
      img("3d-caneca-2", "Caneca em 3D, segunda vista", 1601, 865),
      img("3d-celular", "Vistas do celular em SketchUp", 1601, 1234),
      img("3d-caminhonete-1", "Render da caminhonete, lado direito", 1600, 1287),
      img("3d-caminhonete-2", "Render da caminhonete, lado esquerdo", 1601, 1200),
    ],
  },
];
