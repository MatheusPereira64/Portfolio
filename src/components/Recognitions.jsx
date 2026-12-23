import { getCertificatePreviewSrc, getLocalizedField } from '../data/certifications'
import { getProjectImageSrc } from '../data/projects'
import { RECOGNITIONS } from '../data/recognitions'
import { ExternalLinkIcon } from './ProjectModal'
import Reveal from './Reveal'
import './Recognitions.css'

const isExternal = (href) => /^https?:\/\//.test(href)

/** Janela de navegador com a prévia: captura da página, documentos em leque ou lista de artigos. */
const Preview = ({ preview, language }) => (
  <div className="recog-window" aria-hidden={preview.kind === 'documents' ? 'true' : undefined}>
    <div className="recog-window-bar">
      <span className="recog-window-dots"><i /><i /><i /></span>
      <span className="recog-window-address">{getLocalizedField(preview.address, language)}</span>
    </div>
    <div className={`recog-window-body is-${preview.kind}`}>
      {preview.kind === 'articles' ? (
        <ul>
          {preview.articles.map((article) => (
            <li key={article.href}>
              <a href={article.href} target="_blank" rel="noopener noreferrer" lang="en">
                {article.title}
                <ExternalLinkIcon />
              </a>
              <span>v. 12, n. 59, p. {article.pages}</span>
            </li>
          ))}
        </ul>
      ) : preview.kind === 'image' ? (
        <img
          src={getProjectImageSrc(preview.src)}
          alt={getLocalizedField(preview.alt, language)}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
        />
      ) : (
        preview.documents.map((doc) => (
          <span key={doc.id} className="recog-doc">
            <img src={getCertificatePreviewSrc(doc)} alt="" width={220} height={311} loading="lazy" decoding="async" />
          </span>
        ))
      )}
    </div>
  </div>
)

const Recognitions = ({ language, title, eyebrow }) => (
  <div className="cert-group recog">
    <h3 className="cert-group-title">
      {title}
      <span className="cert-group-count">{RECOGNITIONS.length}</span>
    </h3>
    <ul className="recog-grid">
      {RECOGNITIONS.map((item, index) => (
        <Reveal as="li" key={item.id} className={`recog-card${item.wide ? ' is-wide' : ''}`} index={index}>
          <Preview preview={item.preview} language={language} />
          <div className="recog-body">
          <p className="recog-eyebrow">{eyebrow} · {item.year}</p>
          <h4 className="recog-title">{getLocalizedField(item.title, language)}</h4>
          <p className="recog-text">{getLocalizedField(item.text, language)}</p>
          <dl className="recog-metrics">
            {item.metrics.map((metric) => (
              <div key={metric.value + getLocalizedField(metric.label, 'en')}>
                <dt>{getLocalizedField(metric.label, language)}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
          {item.links && <div className="recog-links">
            {item.links.map((link) => {
              const href = getLocalizedField(link.href, language)
              const external = isExternal(href)
              return (
                <a
                  key={href}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={external ? undefined : (event) => {
                    event.preventDefault()
                    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {getLocalizedField(link.label, language)}
                  {external && <ExternalLinkIcon />}
                </a>
              )
            })}
          </div>}
          </div>
        </Reveal>
      ))}
    </ul>
  </div>
)

export default Recognitions
