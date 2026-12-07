import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Catalogue from './pages/Catalogue.jsx'
import Contact from './pages/Contact.jsx'
import { LANGS, useLang } from './i18n/index.jsx'
import { SITE } from './config.js'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    try {
      window.scrollTo(0, 0)
    } catch {
      /* ignore */
    }
  }, [pathname])
  return null
}

function LangSwitch({ onPick }) {
  const { lang, setLang } = useLang()
  return (
    <div className="langswitch" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={l.code === lang ? 'is-active' : ''}
          aria-pressed={l.code === lang}
          title={l.name}
          onClick={() => {
            setLang(l.code)
            if (onPick) onPick()
          }}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}

function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  const links = (
    <>
      <NavLink to="/" end onClick={() => setOpen(false)}>
        {t.nav.home}
      </NavLink>
      <NavLink to="/catalogue" onClick={() => setOpen(false)}>
        {t.nav.catalogue}
      </NavLink>
      <NavLink to="/contact" onClick={() => setOpen(false)}>
        {t.nav.contact}
      </NavLink>
    </>
  )

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__logo" aria-label={SITE.company}>
          <img src="img/bro/logo.png" alt={SITE.company} />
        </Link>

        <nav className="nav__links nav__links--desktop" aria-label={t.nav.menu}>
          {links}
        </nav>

        <div className="nav__right">
          <LangSwitch />
          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="nav__mobile" hidden={!open} aria-label={t.nav.menu}>
        {links}
      </nav>
    </header>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <img className="footer__logo" src="img/bro/logo.png" alt={SITE.company} />
          <p className="footer__tagline">{t.footer.tagline}</p>
        </div>

        <div>
          <h3>{t.footer.nav}</h3>
          <ul>
            <li>
              <Link to="/">{t.nav.home}</Link>
            </li>
            <li>
              <Link to="/catalogue">{t.nav.catalogue}</Link>
            </li>
            <li>
              <Link to="/contact">{t.nav.contact}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>{t.footer.contact}</h3>
          <ul>
            <li>
              <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              {SITE.linkedinUrl ? (
                <a href={SITE.linkedinUrl} target="_blank" rel="noreferrer">
                  {SITE.linkedinLabel}
                </a>
              ) : (
                <span>{SITE.linkedinLabel}</span>
              )}
            </li>
            <li>
              <a href={SITE.websiteUrl} target="_blank" rel="noreferrer">
                {SITE.websiteLabel}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3>{t.footer.language}</h3>
          <LangSwitch />
        </div>
      </div>

      <div className="footer__band">
        <span>
          © {new Date().getFullYear()} {SITE.company}. {t.footer.rights}
        </span>
        <a href={SITE.websiteUrl} target="_blank" rel="noreferrer">
          {SITE.websiteLabel}
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </>
  )
}
