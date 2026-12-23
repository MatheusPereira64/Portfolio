import { useRef, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { useLanguage } from '../context/LanguageContext'
import { getLocalizedField, getProjectById, getProjectGithubRepos } from '../data/projects'
import { SERVICES } from '../data/services'
import { onNavigate, toHref } from '../utils/routes'
import Icon from './Icon'
import Reveal from './Reveal'
import ServiceDemo from './ServiceDemo'
import './Services.css'

const ICON_PATHS = {
  web: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM3 9.5h18M6 7.25h.01M8.5 7.25h.01',
  chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  plug: 'M9 3v5M15 3v5M6.5 8h11v3a5.5 5.5 0 0 1-11 0zM12 16.5V21',
  phone: 'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3zM11 18h2',
  spark: 'M12 3.5l1.9 5.1a2.5 2.5 0 0 0 1.5 1.5l5.1 1.9-5.1 1.9a2.5 2.5 0 0 0-1.5 1.5L12 20.5l-1.9-5.1a2.5 2.5 0 0 0-1.5-1.5L3.5 12l5.1-1.9a2.5 2.5 0 0 0 1.5-1.5z',
}

const ServiceIcon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
    <path
      d={ICON_PATHS[name]}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** Estudo de caso, quando existe; senão, o repositório. */
const ProjectLink = ({ project, label }) => {
  if (project.slug) {
    const path = `/projetos/${project.slug}`
    return (
      <a className="service-link" href={toHref(path)} onClick={(event) => onNavigate(event, path)}>
        {label}<Icon name="arrow-right" />
      </a>
    )
  }
  const repo = getProjectGithubRepos(project)[0]
  if (!repo) return null
  return (
    <a className="service-link" href={repo.url} target="_blank" rel="noopener noreferrer">
      <Icon name="github" />{label}
    </a>
  )
}

/** Lista de serviços e, ao lado, uma mini demonstração com o projeto que comprova o escolhido. */
const Services = () => {
  const { translations, language } = useLanguage()
  const t = translations[language].services
  const [active, setActive] = useState(SERVICES[0].id)
  const tabRefs = useRef([])
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true })
  const service = SERVICES.find((item) => item.id === active)
  const project = getProjectById(service.project)
  const projectTitle = getLocalizedField(project.title, language)

  const handleKeyDown = (event) => {
    const index = SERVICES.findIndex((item) => item.id === active)
    const last = SERVICES.length - 1
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(SERVICES[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className="services" id="services" data-lang={language}>
      <div className="max-width">
        <Reveal as="h2" className="section-heading">{t.title}</Reveal>
        <Reveal as="p" className="section-intro">{t.intro}</Reveal>
        <Reveal className="services-stage">
          <div className="services-tabs" role="tablist" aria-label={t.title} onKeyDown={handleKeyDown}>
            {SERVICES.map((item, index) => (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`service-tab-${item.id}`}
                className="services-tab"
                aria-selected={item.id === active}
                aria-controls="service-panel"
                tabIndex={item.id === active ? 0 : -1}
                onClick={() => setActive(item.id)}
              >
                <ServiceIcon name={item.icon} />
                {getLocalizedField(item.title, language)}
              </button>
            ))}
          </div>
          <div ref={ref} className="service-panel" id="service-panel" role="tabpanel" aria-labelledby={`service-tab-${active}`}>
            <ServiceDemo key={`${active}-${language}`} id={active} language={language} playing={inView} />
            <div className="service-info">
              <p>{getLocalizedField(service.description, language)}</p>
              <div className="service-proof">
                <span>{t.proof}: <strong>{projectTitle}</strong></span>
                <ProjectLink project={project} label={t.viewProject} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Services
