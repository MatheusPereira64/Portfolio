import { CERTIFICATIONS, countInpiRegistrations } from './certifications'

/**
 * Reconhecimentos: validação de fora (loja de apps, INPI, revista científica), com números e links.
 * Números confirmados por Matheus (currículo de dezembro de 2026) e páginas públicas.
 */
/** Títulos, páginas e DOIs conferidos no Crossref (JETIA, v. 12, n. 59, 2026). */
const JETIA_ARTICLES = [
  {
    title: 'Development of an Integrated Intelligent Manufacturing System Utilizing IoT and Data Mining for the Digital Transformation of Industry 4.0',
    pages: '1059–1070',
    href: 'https://doi.org/10.5935/jetia.v12i59.4495',
  },
  {
    title: 'Development of an Intelligent Machine Parameterization System Using Artificial Intelligence for Industry 4.0',
    pages: '802–810',
    href: 'https://doi.org/10.5935/jetia.v12i59.4458',
  },
  {
    title: 'Development of a Front-End Interface for Real-Time Smart Production Monitoring in the Context of Industry 4.0',
    pages: '712–724',
    href: 'https://doi.org/10.5935/jetia.v12i59.4207',
  },
]

export const RECOGNITIONS = [
  {
    id: 'diga-me-google-play',
    year: '2026',
    preview: {
      kind: 'image',
      address: 'play.google.com/store/apps/details?id=com.digainova.digame',
      src: 'images/recognitions/diga-me-google-play.webp',
      alt: {
        pt: 'Página do Diga Me no Google Play, publicado pela Diga Inova',
        en: 'Diga Me page on Google Play, published by Diga Inova',
        es: 'Página de Diga Me en Google Play, publicada por Diga Inova',
      },
    },
    title: {
      pt: 'Diga Me no ar em 178 países',
      en: 'Diga Me live in 178 countries',
      es: 'Diga Me disponible en 178 países',
    },
    text: {
      pt: 'Versão 1.0.0 publicada no Google Play em dezembro de 2026, com aprovação na App Store para o lançamento conjunto. Na Diga Inova, ajudei a desenvolver e testar features do app em Flutter e do backend em Firebase, além de atuar na publicação e na correção de bugs.',
      en: 'Version 1.0.0 went live on Google Play in December 2026, with App Store approval for a joint launch. At Diga Inova, I helped build and test features for the Flutter app and the Firebase backend, and worked on the release and bug fixes.',
      es: 'Versión 1.0.0 publicada en Google Play en diciembre de 2026, con aprobación en la App Store para el lanzamiento conjunto. En Diga Inova, ayudé a desarrollar y probar funciones de la app en Flutter y del backend en Firebase, además de trabajar en la publicación y la corrección de bugs.',
    },
    metrics: [
      { value: '178', label: { pt: 'Países', en: 'Countries', es: 'Países' } },
      { value: '471', label: { pt: 'Testes no app', en: 'App tests', es: 'Pruebas en la app' } },
      { value: '352', label: { pt: 'Testes no backend', en: 'Backend tests', es: 'Pruebas en el backend' } },
    ],
    links: [
      {
        href: 'https://play.google.com/store/apps/details?id=com.digainova.digame',
        label: { pt: 'Ver no Google Play', en: 'View on Google Play', es: 'Ver en Google Play' },
      },
      {
        href: { pt: 'https://digainova.com/pt-br/portfolio#diga-me', en: 'https://digainova.com/en-us/portfolio#diga-me', es: 'https://digainova.com/pt-br/portfolio#diga-me' },
        label: { pt: 'Site da Diga Inova', en: 'Diga Inova website', es: 'Sitio de Diga Inova' },
      },
    ],
  },
  {
    id: 'inpi',
    year: '2026',
    preview: {
      kind: 'documents',
      address: { pt: 'Registros de programa de computador · INPI', en: 'Computer program registrations · INPI', es: 'Registros de programa de computadora · INPI' },
      documents: CERTIFICATIONS.filter((cert) => cert.issuer === 'INPI'),
    },
    title: {
      pt: `${countInpiRegistrations()} softwares registrados no INPI`,
      en: `${countInpiRegistrations()} software registrations at INPI`,
      es: `${countInpiRegistrations()} softwares registrados en el INPI`,
    },
    text: {
      pt: 'Sistemas de PD&I para a Indústria 4.0 desenvolvidos no ITEGAM e registrados no Instituto Nacional da Propriedade Industrial: manufatura inteligente, parametrização de máquinas com IA, monitoramento de produção e gestão de fichas técnicas.',
      en: "Industry 4.0 R&D systems built at ITEGAM and registered with Brazil's National Institute of Industrial Property: smart manufacturing, AI machine parameterization, production monitoring and technical sheet management.",
      es: 'Sistemas de I+D para la Industria 4.0 desarrollados en ITEGAM y registrados en el Instituto Nacional de la Propiedad Industrial de Brasil: manufactura inteligente, parametrización de máquinas con IA, monitoreo de producción y gestión de fichas técnicas.',
    },
    metrics: [
      { value: String(countInpiRegistrations()), label: { pt: 'Registros', en: 'Registrations', es: 'Registros' } },
      { value: '2026', label: { pt: 'Ano do registro', en: 'Year registered', es: 'Año del registro' } },
    ],
    links: [
      {
        href: '#inpi-registrations',
        label: { pt: 'Ver os registros', en: 'See the registrations', es: 'Ver los registros' },
      },
    ],
  },
  {
    id: 'jetia',
    year: '2026',
    wide: true,
    preview: {
      kind: 'articles',
      address: 'itegam-jetia.org · ISSN 2447-0228',
      articles: JETIA_ARTICLES,
    },
    title: {
      pt: `${JETIA_ARTICLES.length} artigos publicados na JETIA`,
      en: `${JETIA_ARTICLES.length} articles published in JETIA`,
      es: `${JETIA_ARTICLES.length} artículos publicados en JETIA`,
    },
    text: {
      pt: 'Sou coautor de três artigos no Journal of Engineering and Technology for Industrial Applications, escritos com a equipe do ITEGAM sobre os sistemas de manufatura inteligente, parametrização com IA e monitoramento de produção.',
      en: 'I co-authored three articles in the Journal of Engineering and Technology for Industrial Applications, written with the ITEGAM team about the smart manufacturing, AI parameterization and production monitoring systems.',
      es: 'Soy coautor de tres artículos en el Journal of Engineering and Technology for Industrial Applications, escritos con el equipo de ITEGAM sobre los sistemas de manufactura inteligente, parametrización con IA y monitoreo de producción.',
    },
    metrics: [
      { value: String(JETIA_ARTICLES.length), label: { pt: 'Artigos', en: 'Articles', es: 'Artículos' } },
      { value: '2026', label: { pt: 'Ano da publicação', en: 'Year published', es: 'Año de publicación' } },
    ],
  },
]
