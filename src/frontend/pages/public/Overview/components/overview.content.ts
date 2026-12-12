/**
 * Textos fixos dos banners da Visão geral.
 *
 * Para trocar um texto, a data ou o local da final, altere apenas este arquivo:
 * os componentes dos banners não têm texto escrito dentro deles.
 */

export const championshipBannerContent = {
  eyebrow: 'ESPORTE · COMUNIDADE · TRADIÇÃO',
  title: 'Campeonato Vila de Varginha',
  description:
    'Uma competição que reúne equipes, atletas e torcedores, fortalecendo a paixão pelo futebol e a tradição esportiva da nossa comunidade.',
  linkLabel: 'Acompanhar campeonato',
  linkTo: '/portal/partidas',
}

export const finalMatchContent = {
  eyebrow: 'A GRANDE DECISÃO',
  title: 'Final do Campeonato',

  // Os finalistas ainda não foram definidos.
  finalists: [
    { label: 'FINALISTA', name: 'Remoso FC' },
    { label: 'FINALISTA', name: '?' },
  ],

  details: [
    { label: 'DATA', value: '19 de dezembro', wide: false },
    { label: 'HORÁRIO', value: '16h', wide: false },
    { label: 'LOCAL', value: 'Campo Piquiá — Vila de Varginha', wide: true },
  ],

  linkLabel: 'Acompanhar classificação',
  linkTo: '/portal/classificacao',
}
