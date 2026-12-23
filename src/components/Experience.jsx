import { useLanguage } from '../context/LanguageContext'
import BuildStage from './BuildStage'
import Reveal from './Reveal'
import TimelineCard from './TimelineCard'
import './Experience.css'

/**
 * Mais recente primeiro. Os textos vêm do LinkedIn, do site e do currículo; nada além disso.
 * Logo do ITEGAM: símbolo recortado de itegam.org.br/Logo_ITEGAM.svg.
 * Logo da Via Certa: imagem enviada pelo Matheus.
 * Logo da Diga Inova: ícone oficial de digainova.com/assets/img/brand/logo-icon.png.
 */
const EXPERIENCES = [
  {
    id: 'diga-inova',
    mark: 'DI',
    logo: 'images/logos/diga-inova.webp',
    current: true,
    start: '2026-11',
    period: { pt: 'Nov 2026 – atual', en: 'Nov 2026 – present', es: 'Nov 2026 – actual' },
    org: 'Diga Inova',
    place: { pt: 'Remoto · Contrato', en: 'Remote · Contract', es: 'Remoto · Contrato' },
    title: 'Full Stack Mobile Developer (Flutter/Firebase)',
    points: {
      pt: [
        'Desenvolvimento do Diga Me, app de companhia com IA para iOS, Android e Web, em Flutter com arquitetura MVVM.',
        'Backend em Firebase: Cloud Functions em TypeScript, Firestore, autenticação e App Check.',
        'Assinaturas com Stripe Checkout e webhooks do RevenueCat, sincronizadas com o backend.',
        'Correção de bugs críticos antes do lançamento e recursos de privacidade e conformidade com a App Store.',
        'Primeiro lançamento público: versão 1.0.0 no Google Play em 178 países (dez/2026), com aprovação na App Store, 471 testes automatizados no app e 352 no backend.',
      ],
      en: [
        'Development of Diga Me, an AI companion app for iOS, Android and Web, in Flutter with MVVM architecture.',
        'Firebase backend: TypeScript Cloud Functions, Firestore, authentication and App Check.',
        'Subscriptions with Stripe Checkout and RevenueCat webhooks, kept in sync with the backend.',
        'Critical pre-launch bug fixes plus privacy and App Store compliance features.',
        'First public release: version 1.0.0 live on Google Play in 178 countries (Dec 2026), with App Store approval, 471 automated tests in the app and 352 in the backend.',
      ],
      es: [
        'Desarrollo de Diga Me, app de compañía con IA para iOS, Android y Web, en Flutter con arquitectura MVVM.',
        'Backend en Firebase: Cloud Functions en TypeScript, Firestore, autenticación y App Check.',
        'Suscripciones con Stripe Checkout y webhooks de RevenueCat, sincronizadas con el backend.',
        'Corrección de bugs críticos antes del lanzamiento y funciones de privacidad y cumplimiento con la App Store.',
        'Primer lanzamiento público: versión 1.0.0 en Google Play en 178 países (dic/2026), con aprobación en la App Store, 471 pruebas automatizadas en la app y 352 en el backend.',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Firebase', 'TypeScript', 'Stripe', 'RevenueCat'],
  },
  {
    id: 'itegam',
    mark: 'IT',
    logo: 'images/logos/itegam.webp',
    start: '2025-01',
    period: { pt: 'Jan 2025 – Set 2026', en: 'Jan 2025 – Sep 2026', es: 'Ene 2025 – Sep 2026' },
    org: 'ITEGAM',
    place: { pt: 'Manaus · Presencial', en: 'Manaus, Brazil · On-site', es: 'Manaus · Presencial' },
    title: 'Full Stack Software Engineer',
    points: {
      pt: [
        'Início como Frontend Software Engineer (Jan – Ago 2025) e evolução para Full Stack (Ago 2025 – Set 2026).',
        'Projetos de PD&I para Indústria 4.0: aplicações web, APIs e monitoramento industrial em tempo real.',
        'Plataforma SIM 4.0: cerca de 40% menos tempo na geração de relatórios e 50% no carregamento das informações.',
        'Dashboards de OEE, FPY, produtividade e qualidade, com dados em tempo real.',
        'Integrações IoT no chão de fábrica.',
        'Cinco softwares registrados no INPI e três artigos publicados na JETIA, em coautoria com a equipe.',
      ],
      en: [
        'Started as Frontend Software Engineer (Jan – Aug 2025) and moved to Full Stack (Aug 2025 – Sep 2026).',
        'R&D projects for Industry 4.0: web apps, APIs and real-time industrial monitoring.',
        'SIM 4.0 platform: around 40% less reporting time and 50% less time to load information.',
        'OEE, FPY, productivity and quality dashboards with real-time data.',
        'IoT integrations on the shop floor.',
        'Five software registrations at INPI and three articles published in JETIA, co-authored with the team.',
      ],
      es: [
        'Inicio como Frontend Software Engineer (Ene – Ago 2025) y evolución a Full Stack (Ago 2025 – Sep 2026).',
        'Proyectos de I+D para Industria 4.0: aplicaciones web, APIs y monitoreo industrial en tiempo real.',
        'Plataforma SIM 4.0: cerca de 40% menos tiempo en la generación de informes y 50% en la carga de información.',
        'Dashboards de OEE, FPY, productividad y calidad, con datos en tiempo real.',
        'Integraciones IoT en planta.',
        'Cinco softwares registrados en el INPI y tres artículos publicados en JETIA, en coautoría con el equipo.',
      ],
    },
    technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Express', 'PHP', 'Python', 'Java', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'freelancer',
    mark: 'FL',
    icon: 'code',
    start: '2024',
    period: '2024',
    org: { pt: 'Projetos Pessoais e Freelancer', en: 'Personal Projects & Freelancer', es: 'Proyectos Personales y Freelancer' },
    title: 'Full Stack Software Engineer',
    points: {
      pt: [
        'Aplicações web completas com React, Node.js e APIs REST.',
        'Portfólios, sistemas de gestão e integrações modernas.',
      ],
      en: [
        'Full web apps with React, Node.js and REST APIs.',
        'Portfolios, management systems and modern service integrations.',
      ],
      es: [
        'Aplicaciones web completas con React, Node.js y APIs REST.',
        'Portafolios, sistemas de gestión e integraciones modernas.',
      ],
    },
    technologies: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Express', 'Git'],
  },
  {
    id: 'fametro-estagio',
    mark: 'FA',
    logo: 'images/logos/fametro.webp',
    start: '2023-10',
    period: { pt: 'Out 2023 – Dez 2024', en: 'Oct 2023 – Dec 2024', es: 'Oct 2023 – Dic 2024' },
    org: { pt: 'Centro Universitário FAMETRO', en: 'Fametro University Center', es: 'Centro Universitario FAMETRO' },
    place: { pt: 'Manaus · Presencial', en: 'Manaus, Brazil · On-site', es: 'Manaus · Presencial' },
    title: {
      pt: 'Estagiário de Engenharia da Computação – Infraestrutura de TI e Redes',
      en: 'Computer Engineering Intern – IT Infrastructure & Networking',
      es: 'Pasante de Ingeniería de Computación – Infraestructura de TI y Redes',
    },
    points: {
      pt: [
        'Rede do campus: cabeamento, switches, roteadores e Wi-Fi, além das estações dos laboratórios.',
        'Resolução de problemas de conectividade e hardware, com documentação das configurações de rede.',
      ],
      en: [
        'Campus network: cabling, switches, routers and Wi-Fi, plus the lab workstations.',
        'Connectivity and hardware troubleshooting, with documented network configurations.',
      ],
      es: [
        'Red del campus: cableado, switches, routers y Wi-Fi, además de las estaciones de los laboratorios.',
        'Resolución de problemas de conectividad y hardware, con documentación de las configuraciones de red.',
      ],
    },
    technologies: ['Networking', 'Wi-Fi', 'Hardware'],
  },
  {
    id: 'via-certa',
    mark: 'VC',
    logo: 'images/logos/via-certa.webp',
    start: '2023-02',
    period: { pt: 'Fev – Set 2023', en: 'Feb – Sep 2023', es: 'Feb – Sep 2023' },
    org: 'VIA CERTA',
    place: { pt: 'Manaus · Presencial', en: 'Manaus, Brazil · On-site', es: 'Manaus · Presencial' },
    title: { pt: 'Administrador de Banco de Dados', en: 'Database Administrator', es: 'Administrador de Bases de Datos' },
    points: {
      pt: [
        'Bancos de dados dos sistemas internos de logística, estoque e armazém.',
        'Reorganização de tabelas SQL e manutenção dos registros, com validação dos dados.',
        'Suporte aos usuários internos em problemas de banco de dados e sistemas.',
      ],
      en: [
        'Databases behind internal logistics, inventory and warehouse systems.',
        'SQL table reorganization and record maintenance, with data validation.',
        'Support for internal users with database and business system issues.',
      ],
      es: [
        'Bases de datos de los sistemas internos de logística, inventario y almacén.',
        'Reorganización de tablas SQL y mantenimiento de registros, con validación de datos.',
        'Soporte a usuarios internos en problemas de bases de datos y sistemas.',
      ],
    },
    technologies: ['SQL Server', 'SQL', 'Windows Server', 'Database Management', 'Git'],
  },
]

const Experience = () => {
  const { translations, language } = useLanguage()
  const t = translations[language]

  return (
    <section className="experience" id="experience" data-lang={language}>
      <BuildStage id="experience" className="max-width" labels={t.experience.build}>
        <div data-build-group="">
          <h2 className="section-heading" data-build="" data-build-role="layout">{t.experience.title}</h2>
          <p className="section-intro" data-build="" data-build-role="copy">{t.experience.intro}</p>
        </div>
        <ol className="timeline-list">
          {EXPERIENCES.map((item, index) => (
            <TimelineCard
              key={item.id}
              item={item}
              index={index}
              language={language}
              kindLabel={t.experience.role}
              tagsLabel={t.projects.technologies}
              current={t.experience.current}
            />
          ))}
        </ol>
      </BuildStage>
    </section>
  )
}

export default Experience
