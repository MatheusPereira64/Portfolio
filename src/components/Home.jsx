import { useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { useLanguage } from '../context/LanguageContext'
import { goToSection } from '../utils/routes'
import CodeWindow from './CodeWindow'
import HeroRoles from './HeroRoles'
import MotionToggle from './MotionToggle'
import './Home.css'

const DOTS_A = [
  [90, 70, 2],
  [210, 160, 1.4],
  [340, 40, 1.8],
  [480, 210, 1.2],
  [620, 90, 2.2],
  [760, 180, 1.5],
  [900, 50, 1.7],
  [1040, 150, 1.3],
  [150, 320, 1.6],
  [400, 360, 2],
  [680, 300, 1.4],
  [980, 340, 1.8],
]

const DOTS_B = [
  [40, 140, 1.5],
  [180, 240, 2.1],
  [300, 110, 1.2],
  [520, 40, 1.6],
  [700, 220, 1.3],
  [860, 120, 2],
  [1100, 80, 1.4],
  [260, 420, 1.7],
  [560, 380, 1.2],
  [820, 400, 1.9],
  [1080, 280, 1.5],
]

function ParticleLayer({ dots, className }) {
  return (
    <svg className={className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {dots.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
    </svg>
  )
}

const Home = ({ typingDelay = 0.3 }) => {
  const { translations, language } = useLanguage()
  const t = translations[language]
  const { ref, inView } = useInView({ threshold: 0 })

  useEffect(() => {
    const sync = () => {
      document.documentElement.classList.toggle('tab-hidden', document.hidden)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  return (
    <section className="home" id="home" ref={ref}>
      <div className={`hero-particles${inView ? '' : ' is-paused'}`} aria-hidden="true">
        <ParticleLayer dots={DOTS_A} className="hero-particles-layer hero-particles-layer-a" />
        <ParticleLayer dots={DOTS_B} className="hero-particles-layer hero-particles-layer-b" />
      </div>
      <div className="max-width">
        <div className="home-inner">
          <div className="home-content">
            <p className="text-1">{t.home.greeting}</p>
            <h1 className="text-2">{t.home.name}</h1>
            <HeroRoles prefix={t.home.rolePrefix} language={language} startDelay={typingDelay} />
            <CodeWindow delay={typingDelay} />
            <div className="hero-actions">
              <a href="#teams" onClick={(event) => goToSection(event, 'teams')}>
                {t.home.viewProjects}
              </a>
              <a className="hero-cta-secondary" href="#contact" onClick={(event) => goToSection(event, 'contact')}>
                {t.home.talk}
              </a>
            </div>
          </div>
        </div>
      </div>
      <MotionToggle labels={t.home.motion} />
    </section>
  )
}

export default Home
