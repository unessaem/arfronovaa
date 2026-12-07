import { Link } from 'react-router-dom'
import { useLang } from '../i18n/index.jsx'
import { SITE } from '../config.js'

const ICONS = [
  'cat_citrus.png',
  'cat_greenhouse.png',
  'cat_seasonal.png',
  'cat_avocado.png',
  'cat_berries.png',
  'cat_herbs.png',
]

export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>
}

export function Rule({ className = '' }) {
  return <span className={`rule ${className}`} />
}

export function Category({ index }) {
  const { t } = useLang()
  const c = t.categories.items[index]
  return (
    <div className="category">
      <img src={`img/bro/${ICONS[index]}`} alt="" />
      <h3>{c.t}</h3>
      <p>{c.d}</p>
    </div>
  )
}

/** Bloc « Contact Us » repris de la plaquette, utilisé en bas de page. */
export function ContactBlock({ variant = 'home' }) {
  const { t } = useLang()
  const C = (n) => `img/bro/c_${n}.png`
  return (
    <section className={`contact-block contact-block--${variant}`}>
      <img
        className="contact-block__logo"
        src={variant === 'home' ? 'img/bro/contact_logo.png' : 'img/cat/contact_logo.png'}
        alt=""
        aria-hidden="true"
      />
      <div className="container contact-block__body">
        <h2 className="contact-block__title">{t.contactBlock.title}</h2>
        <Rule />
        <ul className="contact-list">
          <li>
            <img src={C('phone')} alt="" />
            <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
          </li>
          <li>
            <img src={C('mail')} alt="" />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          <li>
            <img src={C('linkedin')} alt="" />
            {SITE.linkedinUrl ? (
              <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
                {SITE.linkedinLabel}
              </a>
            ) : (
              <span>{SITE.linkedinLabel}</span>
            )}
          </li>
          <li>
            <img src={C('web')} alt="" />
            <a href={SITE.websiteUrl} target="_blank" rel="noreferrer">
              {SITE.websiteLabel}
            </a>
          </li>
        </ul>
        <Link className="btn btn--primary contact-block__cta" to="/contact">
          {t.hero.ctaContact}
        </Link>
      </div>
    </section>
  )
}
