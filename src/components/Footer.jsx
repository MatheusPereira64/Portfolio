import { useLanguage } from '../context/LanguageContext'
import { SITE_PROFILE } from '../constants/siteProfile'
import { goToSection } from '../utils/routes'
import './Footer.css'

const COPY = {
  pt: {
    tagline: 'Engenheiro de Software Full Stack: web, mobile e Indústria 4.0.',
    about: 'Feito com React e Vite, CSS próprio, três idiomas e testes automatizados no CI.',
    reply: 'Resposta em até 24h',
    navigation: 'Navegação',
    social: 'Redes',
    place: 'Manaus – AM',
    rights: 'Todos os direitos reservados.',
    builtWith: 'Feito com',
  },
  en: {
    tagline: 'Full Stack Software Engineer: web, mobile and Industry 4.0.',
    about: 'Built with React and Vite, hand-written CSS, three languages and automated tests in CI.',
    reply: 'Replies within 24h',
    navigation: 'Navigation',
    social: 'Elsewhere',
    place: 'Manaus, Brazil',
    rights: 'All rights reserved.',
    builtWith: 'Built with',
  },
  es: {
    tagline: 'Ingeniero de Software Full Stack: web, mobile e Industria 4.0.',
    about: 'Hecho con React y Vite, CSS propio, tres idiomas y pruebas automatizadas en el CI.',
    reply: 'Respuesta en hasta 24 h',
    navigation: 'Navegación',
    social: 'Redes',
    place: 'Manaus – AM',
    rights: 'Todos los derechos reservados.',
    builtWith: 'Hecho con',
  },
}

/** Tecnologias deste site (não do currículo): o que de fato o constrói e testa. */
const STACK = [
  { name: 'React', icon: 'devicon-react-original' },
  { name: 'Vite', icon: 'devicon-vitejs-plain' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain' },
  { name: 'CSS', icon: 'devicon-css3-plain' },
  { name: 'Playwright', icon: 'devicon-playwright-plain' },
]

const Footer = () => {
  const { translations, language } = useLanguage()
  const nav = translations[language].nav
  const copy = COPY[language] || COPY.en
  const year = new Date().getFullYear()

  const sections = [
    ['about', nav.about],
    ['teams', nav.projects],
    ['experience', nav.experience],
    ['education', nav.education],
    ['certifications', nav.certifications],
    ['contact', nav.contact],
  ]

  const socials = [
    ['GitHub', SITE_PROFILE.github],
    ['LinkedIn', SITE_PROFILE.linkedin],
    ['E-mail', `mailto:${SITE_PROFILE.email}`],
  ]

  return (
    <footer className="site-footer">
      <div className="max-width">
        <div className="footer-top">
          <div className="footer-intro">
            <p className="footer-name">
              Matheus Pereira<span aria-hidden="true">.</span>
            </p>
            <p className="footer-tagline">{copy.tagline}</p>
            <p className="footer-about">{copy.about}</p>
            <p className="footer-reply">
              <span className="footer-reply-dot" aria-hidden="true" />
              {copy.reply}
            </p>
          </div>

          <nav className="footer-col" aria-label={copy.navigation}>
            <p className="footer-col-title">{copy.navigation}</p>
            <ul className="footer-links is-split">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={(event) => goToSection(event, id)}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <p className="footer-col-title">{copy.social}</p>
            <ul className="footer-links">
              {socials.map(([label, href]) => (
                <li key={label}>
                  <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-rights">
            © {year} Matheus Pereira · {copy.place}. {copy.rights}
          </p>
          <div className="footer-stack">
            <span className="footer-stack-label">{copy.builtWith}</span>
            <ul aria-label={copy.builtWith}>
              {STACK.map((tech) => (
                <li key={tech.name} title={tech.name}>
                  <i className={tech.icon} aria-hidden="true" />
                  <span className="sr-only">{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
