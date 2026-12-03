/*
  Todos os textos do site, na ordem em que aparecem.
  Pessoas, casos e números das telas são fictícios (os mesmos personagens dos vídeos).
*/

/*
  Vídeo da história 2, o primeiro pronto (VIdeo/final-2.mp4, convertido para a web em H.264 1920 px),
  hospedado no Cloudinary. Por enquanto abre nos três plays (apresentação, história 1 e história 2).
*/
const VIDEO_HISTORIA_2 = "https://res.cloudinary.com/nandadias/video/upload/v1796340460/historia-2_dyogla.mp4";

export const brand = {
  name: "Rede Integra Cuidado",
  // e-mail de contato da Camila: falta confirmar. Enquanto estiver vazio, o botão de contato leva ao fim da página.
  email: "",
};

export const nav = {
  links: [
    { label: "Para quem é", href: "#para-quem" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Histórias", href: "#historias" },
    { label: "Contato", href: "#contato" },
  ],
};

/*
  Cenas do hero: quadros do storyboard, enquanto os cortes dos vídeos não ficam prontos.
  `focus` é o ponto da imagem que fica no centro quando o quadro é cortado (no celular, sobretudo).
  Quando o loop de vídeo existir, ele entra em `hero.loop` e substitui as cenas.
*/
export const hero = {
  eyebrow: "Proteção integral de crianças e adolescentes",
  line1: "Cada sinal conta.",
  line2: "A rede",
  accent: "cuida.",
  description:
    "Escola, saúde, assistência social, Conselho Tutelar e Guarda registram e acompanham o mesmo caso. A plataforma junta os sinais da mesma criança e avisa quem precisa agir.",
  play: "Assista à apresentação",
  cta: "Como funciona",
  loop: "",
  video: { src: VIDEO_HISTORIA_2, poster: "/img/cenas/2-11.webp" },
  scenes: [
    { src: "/img/cenas/1-1.webp", focus: "30% 60%" },
    { src: "/img/cenas/2-1.webp", focus: "50% 50%" },
    { src: "/img/cenas/2-12.webp", focus: "62% 40%" },
    { src: "/img/cenas/2-11.webp", focus: "55% 45%" },
    { src: "/img/cenas/3-10.webp", focus: "50% 55%" },
  ],
};

export const audience = {
  label: "Para quem é",
  title: "Feita para quem protege.",
  cards: [
    {
      icon: "landmark",
      title: "Gestão e comissão",
      text: "Os índices da rede num painel só, prontos para a comissão e para o Ministério Público.",
    },
    {
      icon: "users",
      title: "Profissionais da rede",
      text: "Escola, saúde, assistência, Conselho e Guarda no mesmo caso, com o histórico completo.",
    },
    {
      icon: "heart-handshake",
      title: "Comunidade",
      text: "Ajuda a encontrar uma criança desaparecida. Só uma autoridade dispara o alerta.",
    },
  ],
} as const;

export const how = {
  label: "Como funciona",
  title: ["Do primeiro sinal", "ao cuidado em rede."],
  body: "Quem percebe registra. A plataforma junta os registros da mesma criança, avisa o Conselho Tutelar e mantém todos os serviços no mesmo caso.",
  steps: [
    { num: "01", title: "Registrar o sinal.", body: "Quem percebe registra em poucos passos e escolhe quem pode ver cada informação." },
    { num: "02", title: "A rede se conecta.", body: "A plataforma encontra registros da mesma criança em outros serviços e avisa o Conselho Tutelar." },
    { num: "03", title: "Acompanhar junto.", body: "Escola, UBS, CRAS e CREAS seguem a mesma linha do tempo, com prazos e encaminhamentos." },
  ],
  cta: "Leve para o seu município",
  note: "Telas de exemplo, com dados fictícios.",

  // tela 1: a escola registra
  record: {
    label: "NOVA NOTIFICAÇÃO · ESCOLA",
    title: "Lucas, 9 anos",
    progress: "2 de 3 etapas",
    next: { label: "SINAL OBSERVADO", name: "Marcas no braço", time: "Hoje, 10h12 · registrado pela escola" },
    rows: [
      { name: "Sigilo restrito", meta: "Só os serviços do caso veem" },
      { name: "Registro da Rosângela", meta: "Coordenação pedagógica" },
    ],
    later: "PRÓXIMO   ·   Enviar ao Conselho Tutelar",
  },

  // tela 2: a plataforma conecta os registros
  connect: {
    label: "ALERTA DA REDE",
    title: ["3 registros,", "1 criança."],
    child: { name: "Lucas, 9 anos", meta: "UBS, escola e CRAS · últimos 60 dias" },
    servicesLabel: "Serviços que já registraram",
    services: [
      { s: "UBS", on: true },
      { s: "Escola", on: true },
      { s: "CRAS", on: true },
      { s: "CREAS", on: false },
      { s: "CT", on: false },
    ],
    noticeLabel: "Conselho Tutelar avisado",
    notice: "10h14",
    help: "Um registro da UBS, de outubro, apareceu sozinho.",
    button: "Abrir o caso",
  },

  // tela 3: a rede acompanha o mesmo caso
  follow: {
    label: "CASO EM ACOMPANHAMENTO",
    title: ["A rede no", "mesmo caso."],
    body: "Cada serviço vê o que foi feito e o que falta, no nível de sigilo dele.",
    action: { label: "PRÓXIMO PASSO", title: "Visita do CREAS", time: "Quinta, 14h · prazo em 2 dias" },
    button: "Ver a linha do tempo",
  },
};

/*
  As duas histórias dos vídeos, no bloco da foto grande do template: pôster com o play no centro,
  três marcos da história em vidro num canto e, no outro, um pedaço da plataforma
  (a linha do tempo na web na história 1, o alerta no celular na história 2).
  Com `video.src` vazio, o play abre o pôster com "Vídeo em produção".
*/
export const stories = [
  {
    id: "historias",
    dark: false,
    label: "História 1 · na escola",
    title: ["Um sinal na escola.", "A rede inteira vê."],
    body: "A coordenadora Rosângela registra o que percebeu no Lucas, de 9 anos. A plataforma mostra que a UBS já tinha registros dele, e o Conselho Tutelar recebe o alerta com toda a linha do tempo.",
    play: "Assista à história 1",
    video: { src: VIDEO_HISTORIA_2, poster: "/img/cenas/2-6.webp" },
    focus: "64% 40%",
    mirror: false,
    marks: [
      { name: "Notificação registrada", meta: "Escola · hoje, 10h12" },
      { name: "2 registros anteriores", meta: "UBS · outubro e novembro" },
      { name: "Conselho Tutelar avisado", meta: "Conselheira Simone · 10h14" },
    ],
    web: {
      title: "Linha do tempo do Lucas",
      count: "4 registros",
      rows: [
        { when: "out", who: "UBS", what: "Consulta com registro de lesão" },
        { when: "nov", who: "UBS", what: "Retorno sem encaminhamento" },
        { when: "hoje", who: "Escola", what: "Notificação da Rosângela" },
        { when: "hoje", who: "Conselho Tutelar", what: "Alerta recebido" },
      ],
      text: "Cada serviço vê o que os outros já registraram.",
    },
  },
  {
    id: "historia-2",
    dark: true,
    label: "História 2 · na rua",
    title: ["Uma criança some.", "A cidade ajuda a encontrar."],
    body: "A Guarda dispara o alerta da Ana Clara, de 7 anos, com foto, roupa e local. O Seu Antônio, motorista de ônibus, vê a menina no terminal e toca em “Vi esta criança”. O alerta se encerra sozinho e a foto some.",
    play: "Assista à história 2",
    video: { src: VIDEO_HISTORIA_2, poster: "/img/cenas/3-4.webp" },
    focus: "30% 50%",
    mirror: true,
    marks: [
      { name: "Alerta disparado", meta: "Guarda Municipal · 15h40" },
      { name: "Vi esta criança", meta: "Seu Antônio · terminal, 15h52" },
      { name: "Alerta encerrado", meta: "A foto sai de todas as telas" },
    ],
    app: {
      label: "ALERTA · CRIANÇA DESAPARECIDA",
      when: "agora",
      name: "Ana Clara, 7 anos",
      meta: "Vestido amarelo · vista perto do terminal central",
      button: "Vi esta criança",
      text: "Só uma autoridade dispara o alerta.",
    },
  },
] as const;

export const closing = {
  title: ["Leve a rede", "para o seu município."],
  cta: "Quero conversar",
};

export const footer = {
  intro: "Plataforma intersetorial de proteção a crianças e adolescentes.",
  explore: "Navegue",
  research: {
    title: "Nasceu de uma pesquisa",
    text: "Produto técnico do Mestrado Profissional em Saúde da Família (PROFSAÚDE) na Unifesp, sobre como a rede de proteção se articula.",
    people: [
      { role: "Autora", name: "Camila Cristina dos Santos" },
      { role: "Orientação", name: "Rosilda Mendes" },
    ],
  },
  note: "Telas com dados fictícios.",
  copyright: "© 2026 Rede Integra Cuidado",
};
