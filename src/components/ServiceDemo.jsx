const TEXT = {
  pt: {
    pickTime: 'Escolha um horário', booked: 'Horário reservado', production: 'Produção', quality: 'Qualidade',
    sensor: 'Sensor', api: 'API', database: 'Banco', expenses: 'Transações', market: 'Mercado', transport: 'Transporte', salary: 'Salário',
    ask: 'Não consigo acessar o e-mail.', answer: 'Preparei o chamado. Posso abrir?', confirm: 'Confirmar', opened: 'Chamado aberto',
  },
  en: {
    pickTime: 'Pick a time', booked: 'Time booked', production: 'Production', quality: 'Quality',
    sensor: 'Sensor', api: 'API', database: 'Database', expenses: 'Transactions', market: 'Groceries', transport: 'Transport', salary: 'Salary',
    ask: "I can't access my email.", answer: 'I drafted the ticket. Can I open it?', confirm: 'Confirm', opened: 'Ticket opened',
  },
  es: {
    pickTime: 'Elige un horario', booked: 'Horario reservado', production: 'Producción', quality: 'Calidad',
    sensor: 'Sensor', api: 'API', database: 'Base', expenses: 'Transacciones', market: 'Mercado', transport: 'Transporte', salary: 'Salario',
    ask: 'No puedo acceder al correo.', answer: 'Preparé el ticket. ¿Puedo abrirlo?', confirm: 'Confirmar', opened: 'Ticket abierto',
  },
}

const at = (seconds, extra) => ({ '--at': `${seconds}s`, ...extra })
const Done = ({ children, delay }) => (
  <p className="demo-done demo-in" style={at(delay)}>
    <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    {children}
  </p>
)

const HOURS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
const Web = ({ t }) => (
  <div className="demo-stack">
    <p className="demo-label">{t.pickTime}</p>
    <div className="demo-hours">
      {HOURS.map((hour, index) => (
        <span key={hour} className={`demo-in${index === 3 ? ' is-picked' : ''}`} style={at(0.1 + index * 0.08)}>{hour}</span>
      ))}
    </div>
    <Done delay={1.9}>{t.booked}</Done>
  </div>
)

const BARS = [46, 62, 54, 78, 68, 88, 74]
const Dashboards = ({ t }) => (
  <div className="demo-stack">
    <div className="demo-tags">
      {['OEE', 'FPY', t.quality].map((label, index) => (
        <span key={label} className="demo-in" style={at(0.1 + index * 0.12)}>{label}</span>
      ))}
    </div>
    <div className="demo-bars">
      {BARS.map((height, index) => <i key={index} style={at(0.4 + index * 0.12, { height: `${height}%` })} />)}
    </div>
    <p className="demo-label">{t.production}</p>
  </div>
)

const Integrations = ({ t }) => (
  <div className="demo-stack">
    <div className="demo-flow">
      {[t.sensor, t.api, t.database].map((label, index) => (
        <span key={label} className="demo-node demo-in" style={at(0.1 + index * 0.7)}>{label}</span>
      ))}
      <i className="demo-pulse" />
    </div>
    <p className="demo-code demo-in" style={at(1.9)}>POST /readings</p>
    <p className="demo-code is-ok demo-in" style={at(2.4)}>201 Created</p>
  </div>
)

const Apps = ({ t }) => (
  <div className="demo-phone">
    <p className="demo-label">{t.expenses}</p>
    {[[t.market, '−'], [t.transport, '−'], [t.salary, '+']].map(([label, sign], index) => (
      <p key={label} className="demo-row demo-in" style={at(0.3 + index * 0.5)}>
        <span>{label}</span>
        <b className={sign === '+' ? 'is-plus' : ''}>{sign} R$</b>
      </p>
    ))}
  </div>
)

const Ai = ({ t }) => (
  <div className="demo-stack demo-chat">
    <p className="demo-bubble is-user demo-in" style={at(0.2)}>{t.ask}</p>
    <p className="demo-bubble demo-in" style={at(1.1)}>{t.answer}</p>
    <p className="demo-confirm demo-in" style={at(1.8)}>{t.confirm}</p>
    <Done delay={2.8}>{t.opened}</Done>
  </div>
)

const DEMOS = { web: Web, dashboards: Dashboards, integrations: Integrations, apps: Apps, ai: Ai }

/** Mini demonstração de um serviço. Decorativa: o texto do painel já diz tudo a leitores de tela. */
const ServiceDemo = ({ id, language, playing }) => {
  const Demo = DEMOS[id]
  return (
    <div className={`service-demo${playing ? ' is-playing' : ''}`} aria-hidden="true">
      <Demo t={TEXT[language] || TEXT.en} />
    </div>
  )
}

export default ServiceDemo
