import { CERTIFICATIONS, countInpiRegistrations } from './certifications'

/**
 * Reconhecimentos: validação de fora (loja de apps, INPI), com números e links.
 * Números confirmados por Matheus (currículo de dezembro de 2026) e páginas públicas.
 */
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
      pt: 'Versão 1.0.0 publicada no Google Play em dezembro de 2026, com aprovação na App Store para o lançamento conjunto. Desenvolvi o app em Flutter e o backend em Firebase na Diga Inova.',
      en: 'Version 1.0.0 went live on Google Play in December 2026, with App Store approval for a joint launch. I built the Flutter app and the Firebase backend at Diga Inova.',
      es: 'Versión 1.0.0 publicada en Google Play en diciembre de 2026, con aprobación en la App Store para el lanzamiento conjunto. Desarrollé la app en Flutter y el backend en Firebase en Diga Inova.',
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
    year: '2025',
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
      pt: 'Sistemas de PD&I para a Indústria 4.0 desenvolvidos no ITEGAM e registrados no Instituto Nacional da Propriedade Industrial: manufatura inteligente, parametrização de máquinas com IA e monitoramento de produção.',
      en: "Industry 4.0 R&D systems built at ITEGAM and registered with Brazil's National Institute of Industrial Property: smart manufacturing, AI machine parameterization and production monitoring.",
      es: 'Sistemas de I+D para la Industria 4.0 desarrollados en ITEGAM y registrados en el Instituto Nacional de la Propiedad Industrial de Brasil: manufactura inteligente, parametrización de máquinas con IA y monitoreo de producción.',
    },
    metrics: [
      { value: String(countInpiRegistrations()), label: { pt: 'Registros', en: 'Registrations', es: 'Registros' } },
      { value: '2025', label: { pt: 'Ano do registro', en: 'Year registered', es: 'Año del registro' } },
    ],
    links: [
      {
        href: '#inpi-registrations',
        label: { pt: 'Ver os registros', en: 'See the registrations', es: 'Ver los registros' },
      },
    ],
  },
]
