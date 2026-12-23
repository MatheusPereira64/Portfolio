import { SITE_PROFILE, getCvHref } from '../constants/siteProfile'
import { PROJECTS, getLocalizedField, getProjectGithubRepos } from './projects'
import { SERVICES } from './services'

export const ASSISTANT_PERSONA = {
  name: { pt: 'Assistente do Portfólio', en: 'Portfolio Assistant', es: 'Asistente del Portafolio' },
}

export const SKILLS = [
  { name: 'JavaScript' },
  { name: 'TypeScript' },
  { name: 'React' },
  { name: 'PHP' },
  { name: 'Data Visualization' },
  { name: 'ECharts' },
  { name: 'Requirements Analysis' },
  { name: 'Project Management' },
  { name: 'Industry 4.0' },
  { name: 'Node.js' },
  { name: 'HTML/CSS' },
  { name: 'SQL' },
  { name: 'REST APIs' },
  { name: 'Agile/Scrum' },
  { name: 'Python' },
  { name: 'Vue.js' },
  { name: 'MongoDB' },
  { name: 'Docker' },
  { name: 'Git' },
  { name: 'CI/CD' },
  { name: 'Flutter' },
  { name: 'Dart' },
  { name: 'Firebase' },
  { name: 'Stripe' },
  { name: 'RevenueCat' },
]

const knowledge = {
  pt: {
    greeting:
      'Olá! Sou o assistente do portfólio de Matheus Pereira. Posso falar sobre projetos, experiência, tecnologias, formação ou como entrar em contato. Sobre o que você quer saber?',
    professionalSummary:
      'Engenheiro de Computação e Engenheiro de Software com experiência em desenvolvimento frontend, gestão de projetos, transformação digital industrial e soluções Industry 4.0. Especializado em React, TypeScript, JavaScript, dashboards industriais, sistemas de relatórios e plataformas de monitoramento de produção. Experiência em liderar projetos, levantamento de requisitos e entrega de software da concepção ao deploy.',
    specializations: [
      'Engenharia Frontend',
      'Desenvolvimento React',
      'Gestão de Projetos',
      'Industry 4.0',
      'Manufacturing Execution Systems (MES)',
      'Dashboards Industriais',
      'Sistemas de Monitoramento de Produção',
      'Visualização de Dados',
      'Análise de Requisitos',
      'Transformação Digital',
      'Aplicações de Inteligência Artificial',
    ],
    careerGoals:
      'Busca oportunidades como Full Stack Software Engineer, Technical Project Manager ou Industry 4.0 Software Engineer, aplicando tecnologia para melhorar experiências de usuário, processos de negócio e operações industriais.',
    faq: {
      currentRole:
        'Matheus atua como Full Stack Mobile Developer (Flutter/Firebase) na Diga Inova, em contrato remoto, no app Diga Me para iOS, Android e Web. Antes, foi Full Stack Software Engineer no ITEGAM.',
      preferredStack:
        'Stack principal: React, TypeScript, JavaScript, PHP, SQL, REST APIs, Git e tecnologias frontend modernas.',
      industryExperience:
        'Experiência em sistemas para ambientes de manufatura, monitoramento de produção, controle de qualidade e otimização de processos industriais.',
      remoteWork:
        'Aberto a oportunidades remotas internacionais e posições de software engineering no exterior.',
      leadership:
        'Experiência em gestão de projetos de software, levantamento de requisitos, coordenação de stakeholders e liderança de iniciativas de desenvolvimento.',
    },
    availability: {
      openToWork: true,
      status:
        'Aberto a oportunidades internacionais (remoto) — Frontend, Full Stack, Technical PM ou Industry 4.0.',
      location: 'Manaus, Amazonas — Brasil',
      workModes: ['Remoto (internacional)', 'Híbrido', 'Presencial (Manaus)'],
      salaryNote:
        'Faixas salariais são tratadas em conversa direta — use o formulário de contato ou WhatsApp.',
    },
    experience: [
      {
        period: 'Nov 2026 — atual',
        title: 'Full Stack Mobile Developer (Flutter/Firebase)',
        company: 'Diga Inova',
        summary:
          'App Diga Me, de companhia com IA, para iOS, Android e Web em Flutter (MVVM). Backend em Firebase com Cloud Functions em TypeScript, pagamentos com Stripe e RevenueCat, recursos de privacidade e o primeiro lançamento: versão 1.0.0 no Google Play em 178 países (dez/2026), com aprovação na App Store, 471 testes no app e 352 no backend.',
        technologies: ['Flutter', 'Dart', 'Firebase', 'TypeScript', 'Stripe', 'RevenueCat'],
      },
      {
        period: 'Jan 2025 — Set 2026',
        title: 'Full Stack Software Engineer',
        company: 'ITEGAM',
        summary:
          'Frontend Software Engineer (Jan – Ago 2025) e depois Full Stack (Ago 2025 – Set 2026). Cerca de 40% menos tempo em relatórios e 50% no carregamento de informações na plataforma SIM 4.0. Atuação em projetos de PD&I para Indústria 4.0: aplicações web, APIs, monitoramento e gestão de processos industriais. Frontend e backend, integrações com equipamentos e IoT, dados em tempo real, dashboards e indicadores (OEE, FPY, produtividade e qualidade). Stack: React, Vue.js, TypeScript, Node.js, Python, Java, PostgreSQL, Redis e Docker.',
        technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Express', 'PHP', 'Python', 'Java', 'PostgreSQL', 'Redis', 'Docker'],
      },
      {
        period: '2024',
        title: 'Full Stack Software Engineer',
        company: 'Projetos Pessoais e Freelancer',
        summary:
          'Aplicações web com React, Node.js, APIs REST e integrações (EmailJS, GitHub Pages).',
        technologies: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Express', 'Git'],
      },
      {
        period: 'Out 2023 — Dez 2024',
        title: 'Estagiário de Engenharia da Computação – Infraestrutura de TI e Redes',
        company: 'Centro Universitário FAMETRO',
        summary:
          'Rede do campus (cabeamento, switches, roteadores e Wi-Fi) e estações dos laboratórios, com resolução de problemas de conectividade e hardware.',
        technologies: ['Networking', 'Wi-Fi', 'Hardware'],
      },
      {
        period: 'Fev — Set 2023',
        title: 'Administrador de Banco de Dados',
        company: 'VIA CERTA',
        summary:
          'Bancos de dados dos sistemas internos de logística, estoque e armazém: reorganização de tabelas SQL, validação de registros e suporte aos usuários.',
        technologies: ['SQL Server', 'SQL', 'Windows Server', 'Database Management', 'Troubleshooting'],
      },
      {
        period: '2022 — 2023',
        title: 'Engenharia da Computação — Desenvolvimento de Software',
        company: 'FAMETRO · Samsung Ocean',
        summary:
          'Projetos acadêmicos e programas Samsung Ocean em React.js, JavaScript, Unity e Python durante a graduação em Engenharia da Computação.',
        technologies: ['JavaScript', 'React', 'Python', 'HTML/CSS', 'Unity', 'Git'],
      },
    ],
    education: [
      { title: 'Bacharelado em Engenharia da Computação', institution: 'FAMETRO', period: '2019 — 2024' },
      { title: 'Análise e Desenvolvimento de Sistemas', institution: 'ITEGAM', period: '2023 — 2024' },
      { title: 'Inglês, nível avançado', institution: 'ICBEU', period: '2019' },
      { title: 'Lógica e Programação WEB — Full Stack', institution: 'Flexpeak', period: '2023' },
    ],
    languages: [
      { name: 'Português', level: 'Nativo' },
      { name: 'Inglês', level: 'Avançado (ICBEU)' },
      { name: 'Espanhol', level: 'Intermediário (site trilíngue)' },
    ],
    blogNote:
      'Matheus é coautor de três artigos na revista JETIA (2026), listados em Certificados. Outras publicações estão no LinkedIn.',
  },
  en: {
    greeting:
      "Hi! I'm the assistant on Matheus Pereira's portfolio. I can tell you about projects, experience, technologies, education, or how to get in touch. What would you like to know?",
    professionalSummary:
      'Computer Engineer and Software Engineer with experience in frontend development, project management, industrial digital transformation, and Industry 4.0 solutions. Specialized in React, TypeScript, JavaScript, industrial dashboards, reporting systems, and production monitoring platforms. Experienced in leading projects, gathering requirements, and delivering software solutions from conception to deployment.',
    specializations: [
      'Frontend Engineering',
      'React Development',
      'Project Management',
      'Industry 4.0',
      'Manufacturing Execution Systems (MES)',
      'Industrial Dashboards',
      'Production Monitoring Systems',
      'Data Visualization',
      'Requirements Analysis',
      'Digital Transformation',
      'Artificial Intelligence Applications',
    ],
    careerGoals:
      'Seeking Full Stack Software Engineer, Technical Project Manager, or Industry 4.0 Software Engineer opportunities where technology can be leveraged to improve user experiences, business processes, and industrial operations.',
    faq: {
      currentRole:
        'Matheus works as a Full Stack Mobile Developer (Flutter/Firebase) at Diga Inova, on a remote contract, building the Diga Me app for iOS, Android, and Web. Before that, he was a Full Stack Software Engineer at ITEGAM.',
      preferredStack:
        'His primary stack includes React, TypeScript, JavaScript, PHP, SQL, REST APIs, Git, and modern frontend technologies.',
      industryExperience:
        'He has experience developing systems for manufacturing environments, production monitoring, quality control, and industrial process optimization.',
      remoteWork:
        'Matheus is open to remote opportunities worldwide and is actively pursuing international software engineering positions.',
      leadership:
        'He has experience managing software projects, gathering requirements, coordinating stakeholders, and leading development initiatives.',
    },
    availability: {
      openToWork: true,
      status:
        'Open to international remote opportunities — Frontend, Full Stack, Technical PM, or Industry 4.0 roles.',
      location: 'Manaus, Amazonas — Brazil',
      workModes: ['Remote (worldwide)', 'Hybrid', 'On-site (Manaus)'],
      salaryNote: 'Salary expectations are discussed directly — use the contact form or WhatsApp.',
    },
    experience: [
      {
        period: 'Nov 2026 — present',
        title: 'Full Stack Mobile Developer (Flutter/Firebase)',
        company: 'Diga Inova',
        summary:
          'Diga Me, an AI companion app for iOS, Android, and Web, in Flutter (MVVM). Firebase backend with TypeScript Cloud Functions, payments with Stripe and RevenueCat, privacy features, and the first release: version 1.0.0 live on Google Play in 178 countries (Dec 2026), with App Store approval, 471 tests in the app and 352 in the backend.',
        technologies: ['Flutter', 'Dart', 'Firebase', 'TypeScript', 'Stripe', 'RevenueCat'],
      },
      {
        period: 'Jan 2025 — Sep 2026',
        title: 'Full Stack Software Engineer',
        company: 'ITEGAM',
        summary:
          'Frontend Software Engineer (Jan – Aug 2025), then Full Stack (Aug 2025 – Sep 2026). Around 40% less reporting time and 50% less time to load information on the SIM 4.0 platform. R&D projects for Industry 4.0: web apps, APIs, and industrial process monitoring. Frontend and backend work, equipment and IoT integrations, real-time data, dashboards and KPIs (OEE, FPY, productivity and quality). Stack: React, Vue.js, TypeScript, Node.js, Python, Java, PostgreSQL, Redis and Docker.',
        technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Express', 'PHP', 'Python', 'Java', 'PostgreSQL', 'Redis', 'Docker'],
      },
      {
        period: '2024',
        title: 'Full Stack Software Engineer',
        company: 'Personal Projects & Freelancer',
        summary: 'Web apps with React, Node.js, REST APIs, and integrations (EmailJS, GitHub Pages).',
        technologies: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Express', 'Git'],
      },
      {
        period: 'Oct 2023 — Dec 2024',
        title: 'Computer Engineering Intern – IT Infrastructure & Networking',
        company: 'Fametro University Center',
        summary:
          'Campus network (cabling, switches, routers, and Wi-Fi) and lab workstations, troubleshooting connectivity and hardware issues.',
        technologies: ['Networking', 'Wi-Fi', 'Hardware'],
      },
      {
        period: 'Feb — Sep 2023',
        title: 'Database Administrator',
        company: 'VIA CERTA',
        summary:
          'Databases behind internal logistics, inventory, and warehouse systems: SQL table reorganization, record validation, and user support.',
        technologies: ['SQL Server', 'SQL', 'Windows Server', 'Database Management', 'Troubleshooting'],
      },
      {
        period: '2022 — 2023',
        title: 'Computer Engineering — Software Development',
        company: 'FAMETRO · Samsung Ocean',
        summary:
          'Academic software projects and Samsung Ocean programs in React.js, JavaScript, Unity, and Python during the Computer Engineering degree.',
        technologies: ['JavaScript', 'React', 'Python', 'HTML/CSS', 'Unity', 'Git'],
      },
    ],
    education: [
      { title: 'Bachelor of Computer Engineering', institution: 'FAMETRO', period: '2019 — 2024' },
      { title: 'Systems Analysis and Development', institution: 'ITEGAM', period: '2023 — 2024' },
      { title: 'English, advanced level', institution: 'ICBEU', period: '2019' },
      { title: 'WEB Logic and Programming — Full Stack', institution: 'Flexpeak', period: '2023' },
    ],
    languages: [
      { name: 'Portuguese', level: 'Native' },
      { name: 'English', level: 'Advanced (ICBEU)' },
      { name: 'Spanish', level: 'Intermediate (trilingual site)' },
    ],
    blogNote: 'Matheus co-authored three articles in the JETIA journal (2026), listed under Certificates. Other posts are on LinkedIn.',
  },
  es: {
    greeting:
      '¡Hola! Soy el asistente del portafolio de Matheus Pereira. Puedo hablar de proyectos, experiencia, tecnologías, formación o cómo ponerte en contacto. ¿Qué te gustaría saber?',
    professionalSummary:
      'Ingeniero de Computación e Ingeniero de Software con experiencia en desarrollo frontend, gestión de proyectos, transformación digital industrial y soluciones Industry 4.0. Especializado en React, TypeScript, JavaScript, dashboards industriales, sistemas de informes y plataformas de monitoreo de producción. Experiencia liderando proyectos, recopilando requisitos y entregando software desde la concepción hasta el despliegue.',
    specializations: [
      'Ingeniería Frontend',
      'Desarrollo React',
      'Gestión de Proyectos',
      'Industry 4.0',
      'Manufacturing Execution Systems (MES)',
      'Dashboards Industriales',
      'Sistemas de Monitoreo de Producción',
      'Visualización de Datos',
      'Análisis de Requisitos',
      'Transformación Digital',
      'Aplicaciones de Inteligencia Artificial',
    ],
    careerGoals:
      'Busca oportunidades como Full Stack Software Engineer, Technical Project Manager o Industry 4.0 Software Engineer, aplicando tecnología para mejorar experiencias de usuario, procesos de negocio y operaciones industriales.',
    faq: {
      currentRole:
        'Matheus trabaja como Full Stack Mobile Developer (Flutter/Firebase) en Diga Inova, con contrato remoto, en la app Diga Me para iOS, Android y Web. Antes, fue Full Stack Software Engineer en ITEGAM.',
      preferredStack:
        'Stack principal: React, TypeScript, JavaScript, PHP, SQL, REST APIs, Git y tecnologías frontend modernas.',
      industryExperience:
        'Experiencia desarrollando sistemas para entornos de manufactura, monitoreo de producción, control de calidad y optimización de procesos industriales.',
      remoteWork:
        'Abierto a oportunidades remotas internacionales y posiciones de ingeniería de software en el exterior.',
      leadership:
        'Experiencia gestionando proyectos de software, recopilando requisitos, coordinando stakeholders y liderando iniciativas de desarrollo.',
    },
    availability: {
      openToWork: true,
      status:
        'Abierto a oportunidades remotas internacionales — Frontend, Full Stack, Technical PM o Industry 4.0.',
      location: 'Manaus, Amazonas — Brasil',
      workModes: ['Remoto (internacional)', 'Híbrido', 'Presencial (Manaus)'],
      salaryNote:
        'Las expectativas salariales se tratan en conversación directa — usa el formulario o WhatsApp.',
    },
    experience: [
      {
        period: 'Nov 2026 — actual',
        title: 'Full Stack Mobile Developer (Flutter/Firebase)',
        company: 'Diga Inova',
        summary:
          'Diga Me, app de compañía con IA para iOS, Android y Web, en Flutter (MVVM). Backend en Firebase con Cloud Functions en TypeScript, pagos con Stripe y RevenueCat, funciones de privacidad y el primer lanzamiento: versión 1.0.0 en Google Play en 178 países (dic/2026), con aprobación en la App Store, 471 pruebas en la app y 352 en el backend.',
        technologies: ['Flutter', 'Dart', 'Firebase', 'TypeScript', 'Stripe', 'RevenueCat'],
      },
      {
        period: 'Ene 2025 — Sep 2026',
        title: 'Full Stack Software Engineer',
        company: 'ITEGAM',
        summary:
          'Frontend Software Engineer (Ene – Ago 2025) y luego Full Stack (Ago 2025 – Sep 2026). Cerca de 40% menos tiempo en informes y 50% en la carga de información en la plataforma SIM 4.0. Proyectos de I+D para Industria 4.0: aplicaciones web, APIs y monitoreo de procesos industriales. Frontend y backend, integraciones con equipos e IoT, datos en tiempo real, dashboards e indicadores (OEE, FPY, productividad y calidad). Stack: React, Vue.js, TypeScript, Node.js, Python, Java, PostgreSQL, Redis y Docker.',
        technologies: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Node.js', 'Express', 'PHP', 'Python', 'Java', 'PostgreSQL', 'Redis', 'Docker'],
      },
      {
        period: '2024',
        title: 'Full Stack Software Engineer',
        company: 'Proyectos Personales y Freelancer',
        summary:
          'Aplicaciones web con React, Node.js, APIs REST e integraciones (EmailJS, GitHub Pages).',
        technologies: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Express', 'Git'],
      },
      {
        period: 'Oct 2023 — Dic 2024',
        title: 'Pasante de Ingeniería de Computación – Infraestructura de TI y Redes',
        company: 'Centro Universitario FAMETRO',
        summary:
          'Red del campus (cableado, switches, routers y Wi-Fi) y estaciones de los laboratorios, con resolución de problemas de conectividad y hardware.',
        technologies: ['Networking', 'Wi-Fi', 'Hardware'],
      },
      {
        period: 'Feb — Sep 2023',
        title: 'Administrador de Bases de Datos',
        company: 'VIA CERTA',
        summary:
          'Bases de datos de los sistemas internos de logística, inventario y almacén: reorganización de tablas SQL, validación de registros y soporte a usuarios.',
        technologies: ['SQL Server', 'SQL', 'Windows Server', 'Database Management', 'Troubleshooting'],
      },
      {
        period: '2022 — 2023',
        title: 'Ingeniería de Computación — Desarrollo de Software',
        company: 'FAMETRO · Samsung Ocean',
        summary:
          'Proyectos académicos y programas Samsung Ocean en React.js, JavaScript, Unity y Python durante la carrera de Ingeniería de Computación.',
        technologies: ['JavaScript', 'React', 'Python', 'HTML/CSS', 'Unity', 'Git'],
      },
    ],
    education: [
      { title: 'Licenciatura en Ingeniería de Computación', institution: 'FAMETRO', period: '2019 — 2024' },
      { title: 'Análisis y Desarrollo de Sistemas', institution: 'ITEGAM', period: '2023 — 2024' },
      { title: 'Inglés, nivel avanzado', institution: 'ICBEU', period: '2019' },
      { title: 'Lógica y Programación WEB — Full Stack', institution: 'Flexpeak', period: '2023' },
    ],
    languages: [
      { name: 'Portugués', level: 'Nativo' },
      { name: 'Inglés', level: 'Avanzado (ICBEU)' },
      { name: 'Español', level: 'Intermedio (sitio trilingüe)' },
    ],
    blogNote: 'Matheus es coautor de tres artículos en la revista JETIA (2026), listados en Certificados. Otras publicaciones están en LinkedIn.',
  },
}

export { getWhatsAppUrl } from '../constants/siteProfile'

export function getKnowledge(language) {
  return knowledge[language] || knowledge.en
}

/** Text block injected into Gemini system prompt */
export function buildKnowledgeContext(language) {
  const k = getKnowledge(language)
  const skillsLine = SKILLS.map((s) => s.name).join(', ')
  const specLine = k.specializations.join(', ')
  const expBlock = k.experience
    .map(
      (e) =>
        `- ${e.period}: ${e.title} @ ${e.company}. ${e.summary}`
    )
    .join('\n')
  const eduBlock = k.education
    .map((e) => `- ${e.title}, ${e.institution} (${e.period})`)
    .join('\n')
  const langBlock = k.languages.map((l) => `- ${l.name}: ${l.level}`).join('\n')
  const projBlock = PROJECTS.map((project) => {
    const demo = project.demo ? ` URL: ${project.demo}` : ''
    const repo = getProjectGithubRepos(project)[0]
    const impact = project.impact ? ` Result: ${project.impact.value} ${getLocalizedField(project.impact.label, language)}.` : ''
    return `- ${getLocalizedField(project.title, language)}: ${getLocalizedField(project.description, language)}${impact} Stack: ${project.technologies.join(', ')}.${demo}${repo ? ` Repo: ${repo.url}` : ''}`
  }).join('\n')

  return `
Name: ${SITE_PROFILE.fullName}
Email: ${SITE_PROFILE.email}
Phone: ${SITE_PROFILE.phoneDisplayEn} (${SITE_PROFILE.phoneDigits})
LinkedIn: ${SITE_PROFILE.linkedin}
GitHub: ${SITE_PROFILE.github}
Portfolio: ${SITE_PROFILE.portfolioUrl}
CV PDF (English): ${getCvHref('en')}
CV PDF (Portuguese): ${getCvHref('pt')}

Professional summary:
${k.professionalSummary}

Specializations: ${specLine}

Career goals:
${k.careerGoals}

FAQ — Current role: ${k.faq.currentRole}
FAQ — Preferred stack: ${k.faq.preferredStack}
FAQ — Industry experience: ${k.faq.industryExperience}
FAQ — Remote work: ${k.faq.remoteWork}
FAQ — Leadership: ${k.faq.leadership}

Availability: ${k.availability.status}
Location: ${k.availability.location}
Work modes: ${k.availability.workModes.join(', ')}
${k.availability.salaryNote}

Skills: ${skillsLine}

Experience:
${expBlock}

Education:
${eduBlock}

Languages:
${langBlock}

Services: ${SERVICES.map((service) => getLocalizedField(service.title, language)).join(', ')}

Projects:
${projBlock}

Blog: ${k.blogNote}
`.trim()
}

export function buildSystemPrompt(language) {
  const langInstruction =
    language === 'pt'
      ? 'Responda sempre em português do Brasil.'
      : language === 'es'
        ? 'Responda siempre en español.'
        : 'Always respond in English.'

  return `You are ${ASSISTANT_PERSONA.name[language] || ASSISTANT_PERSONA.en}, a friendly virtual assistant on Matheus Pereira's portfolio website.
${langInstruction}
Use ONLY the facts below. If something is not listed, say you don't have that detail and suggest contact or LinkedIn.
Be concise (2–4 short paragraphs max). When relevant, mention links (LinkedIn, GitHub, portfolio, CV).
Highlight Industry 4.0, industrial dashboards, and project management experience when relevant.
Do not invent projects, employers, or salary figures.

${buildKnowledgeContext(language)}`
}
