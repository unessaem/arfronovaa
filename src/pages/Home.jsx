import { Link } from 'react-router-dom'
import { Canvas, T, Box } from '../components/Canvas.jsx'
import { Category, ContactBlock, Eyebrow, Rule } from '../components/Pieces.jsx'
import { Lines, useLang, usePageMeta } from '../i18n/index.jsx'

const I = (n) => `img/bro/${n}`
// Décalage vertical pour aligner la boîte HTML sur la bbox du PDF (en pt).
const Y = (y, size) => y + size * 0.15
// Choisit une valeur selon la langue (les traductions sont plus longues).
const byLang = (lang, en, fr, es) => ({ en, fr, es })[lang]

/* 01 — Couverture */
function Hero() {
  const { t, lang } = useLang()
  const size = byLang(lang, 31.5, 29, 25.5)
  return (
    <section className="hero">
      <Canvas src={I('hero.jpg')} w={842} h={595} alt="">
        <T x={795} y={63} size={size} lh={size * 1.2} align="right" as="h1" className="hero__title">
          <Lines text={t.hero.title} />
        </T>
        <T x={795} y={147.5} size={11} lh={16} align="right" className="hero__tagline">
          <Lines text={t.hero.tagline} />
        </T>
        <T x={184} y={Y(273, 11.5)} size={11.5} className="hero__map">USA</T>
        <T x={332} y={Y(261, 11.5)} size={11.5} className="hero__map">Morocco</T>
        <T x={426} y={Y(317, 11.5)} size={11.5} className="hero__map">Africa</T>
        <T x={592} y={Y(295, 11.5)} size={11.5} className="hero__map">Asia</T>
      </Canvas>
      <div className="hero__cta">
        <Link className="btn btn--primary" to="/catalogue">
          {t.hero.ctaCatalogue}
        </Link>
        <Link className="btn btn--ghost" to="/contact">
          {t.hero.ctaContact}
        </Link>
      </div>
    </section>
  )
}

/* 02 — Logo */
function LogoSplash() {
  return (
    <section className="splash">
      <img src={I('logo.png')} alt="Afronova Invest" />
    </section>
  )
}

/* 03 — Qui sommes-nous */
function WhoWeAre() {
  const { t } = useLang()
  return (
    <section className="section who">
      <div className="container who__grid">
        <div className="who__left">
          <Lines as="h2" className="big-title who__title" text={t.who.title} />
          <Rule />
        </div>
        <div className="who__right">
          <div className="text-justify who__text">
            <p>{t.who.p1}</p>
            <p>{t.who.p2}</p>
            <p>{t.who.p3}</p>
          </div>
          <div className="who__cards">
            <div className="mission">
              <h3>{t.who.missionTitle}</h3>
              <span className="mission__dash" />
              <p>{t.who.missionQuote}</p>
            </div>
            <img className="who__photo" src={I('who.jpg')} alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}

/* 04 — Nos services */
function Services() {
  const { t } = useLang()
  return (
    <section className="section services">
      <div className="container">
        <Eyebrow>{t.services.kicker}</Eyebrow>
        <h2 className="section-title">{t.services.title}</h2>
        <Rule />
        <div className="services__grid">
          {t.services.items.map((s) => (
            <div className="service" key={s.n}>
              <span className="service__bar" />
              <span className="service__num">{s.n}</span>
              <h3>{s.t}</h3>
              <ul>
                {s.list.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="services__photos">
          <img src={I('svc1.jpg')} alt="" style={{ flex: 349 }} />
          <img src={I('svc2.jpg')} alt="" style={{ flex: 184 }} />
          <img src={I('svc3.jpg')} alt="" style={{ flex: 225 }} />
        </div>
      </div>
    </section>
  )
}

/* 05 — Catégories de produits frais */
function Categories() {
  const { t } = useLang()
  return (
    <section className="section categories">
      <div className="container">
        <div className="categories__head">
          <div>
            <Eyebrow>{t.categories.kicker}</Eyebrow>
            <Lines as="h2" className="big-title" text={t.categories.title} />
            <Rule />
          </div>
          <p className="text-justify categories__intro">{t.categories.intro}</p>
        </div>
        <div className="categories__grid">
          {t.categories.items.map((c, i) => (
            <Category index={i} key={c.t} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* 06 — Pourquoi nous choisir */
function Why() {
  const { t } = useLang()
  return (
    <section className="section why">
      <div className="container">
        <Eyebrow>{t.why.kicker}</Eyebrow>
        <h2 className="big-title why__title">{t.why.title}</h2>
        <Rule />
        <div className="why__grid">
          <div className="why__photos">
            <img src={I('why1.jpg')} alt="" />
            <img src={I('why2.jpg')} alt="" />
          </div>
          <div>
            <p className="text-justify why__text">{t.why.text}</p>
            <ul className="dot-list">
              {t.why.bullets.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 07 — Certifications */
function Certifications() {
  const { t } = useLang()
  return (
    <section className="section certs">
      <div className="container certs__grid">
        <div>
          <Eyebrow>{t.certs.kicker}</Eyebrow>
          <Lines as="h2" className="big-title" text={t.certs.title} />
          <Rule />
          <p className="text-justify certs__text">{t.certs.text}</p>
          <img
            className="certs__logos"
            src={I('certs.png')}
            alt="GLOBALG.A.P, GRASP, SMETA, BRCGS, IFS Food, HACCP, ISO 22000"
          />
        </div>
        <div className="certs__side">
          <img className="certs__photo" src={I('cert_photo.jpg')} alt="" />
          <div className="certs__box">
            <img src={I('chevron.png')} alt="" />
            <p className="text-justify">{t.certs.boxText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* 08 — Processus */
function Process() {
  const { t, lang } = useLang()
  const xs = [65, 187, 303.5, 423, 540.5, 655.5, 776.5]
  const size = byLang(lang, 14.2, 11.4, 11.4)
  return (
    <section className="process">
      <div className="container process__head">
        <Eyebrow>{t.process.kicker}</Eyebrow>
        <Lines as="h2" className="section-title center" text={t.process.title} />
        <Lines as="p" className="process__sub" text={t.process.sub} />
        <span className="process__line" />
      </div>
      <Canvas src={I('process.jpg')} w={842} h={373} className="process__canvas">
        {t.process.steps.map(([a, b], i) => (
          <T key={a + b} x={xs[i]} y={Y(18, size)} size={size} lh={size * 1.2} align="center" className="process__step">
            {a}
            <br />
            {b}
          </T>
        ))}
      </Canvas>
    </section>
  )
}

/* 09 — Réseau de marchés */
function Network() {
  const { t, lang } = useLang()
  const O = 190
  const node = byLang(lang, 10.1, 8.8, 8.6)
  const ribbon = byLang(lang, 16, 14, 13.5)
  const country = (x, y, text) => (
    <T key={text} x={x} y={Y(y - O, 10.3)} size={10.3} className="net__country">
      {text}
    </T>
  )
  return (
    <section className="section network">
      <div className="container network__head">
        <div>
          <Eyebrow>{t.network.kicker}</Eyebrow>
          <Lines as="h2" className="big-title" text={t.network.title} />
          <Rule />
        </div>
        <div className="network__box">
          <p>{t.network.p1}</p>
          <p>{t.network.p2}</p>
        </div>
      </div>
      <div className="container">
        <Canvas src={I('network.jpg')} w={842} h={390} className="network__canvas">
          <T x={56} y={Y(212 - O, ribbon)} size={ribbon} className="net__ribbon">{t.network.morocco}</T>
          <T x={574} y={Y(234 - O, ribbon)} size={ribbon} className="net__ribbon">{t.network.international}</T>
          <T x={422} y={Y(441 - O, ribbon)} size={ribbon} className="net__ribbon">{t.network.focus}</T>
          <T x={79} y={Y(264 - O, node)} size={node} className="net__node">{t.network.growers}</T>
          <T x={66} y={Y(293 - O, node)} size={node} className="net__node">{t.network.exporters}</T>
          <T x={202} y={Y(301 - O, node)} size={node} className="net__node">{t.network.packing}</T>
          <Box x={563} y={Y(268 - O, 11)} width={193} size={11} lh={13.3} className="net__para">
            {t.network.intlText}
          </Box>
          {country(450, 486, t.network.countries[0])}
          {country(580, 486, t.network.countries[1])}
          {country(719, 486, t.network.countries[2])}
          {country(450, 531, t.network.countries[3])}
          {country(580, 533, t.network.countries[4])}
          {country(718, 531, t.network.countries[5])}
        </Canvas>
      </div>
    </section>
  )
}

/* 10 — Engagement qualité */
function Commitment() {
  const { t } = useLang()
  return (
    <section className="section commit">
      <div className="container commit__grid">
        <div className="commit__left">
          <Eyebrow>{t.commitment.kicker}</Eyebrow>
          <Lines as="h2" className="big-title" text={t.commitment.title} />
          <p className="commit__intro">{t.commitment.intro}</p>
          <ul className="dot-list commit__list">
            {t.commitment.bullets.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <span className="commit__arc" aria-hidden="true" />
        </div>
        <div className="commit__right">
          <img src={I('quality.jpg')} alt="" />
          <h3>{t.commitment.labTitle}</h3>
          <p className="text-justify">
            {t.commitment.labP1}
            <br />
            {t.commitment.labP2}
          </p>
          <ul className="check-list">
            {t.commitment.labList.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* 11 — Pont qualité */
function Bridge() {
  const { t, lang } = useLang()
  const size = byLang(lang, 21, 17, 17)
  return (
    <section className="bridge">
      <div className="container bridge__grid">
        <Lines as="p" className="bridge__text" text={t.bridge.text} />
        <Canvas src={I('triangle.jpg')} w={462} h={440} className="bridge__canvas">
          <T x={225.5} y={214} size={size} lh={size * 1.3} align="center" className="bridge__quote">
            <Lines text={t.bridge.quote} />
          </T>
        </Canvas>
      </div>
    </section>
  )
}

/* 12 — Nos atouts */
function Advantages() {
  const { t } = useLang()
  const photos = ['adv1.jpg', 'adv2.jpg', 'adv3.jpg', 'adv4.jpg', 'adv5.jpg', 'adv6.jpg']
  const icons = ['ic_network.png', 'ic_transp.png', 'ic_quality.png', 'ic_market.png', 'ic_ops.png', 'ic_partner.png']
  return (
    <section className="section adv">
      <div className="container adv__grid">
        {t.advantages.map((label, i) => (
          <div className="adv__item" key={photos[i]}>
            <img className="adv__photo" src={I(photos[i])} alt="" />
            <div>
              <img className="adv__icon" src={I(icons[i])} alt="" />
              <Lines as="p" text={label} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* 13 — Fin */
function Closing() {
  const { t } = useLang()
  return (
    <section className="closing">
      <div className="closing__top">
        <img src={I('logo.png')} alt="Afronova Invest" />
        <Lines as="p" text={t.closing.tagline} />
      </div>
    </section>
  )
}

export default function Home() {
  usePageMeta('home')
  return (
    <main>
      <Hero />
      <LogoSplash />
      <WhoWeAre />
      <Services />
      <Categories />
      <Why />
      <Certifications />
      <Process />
      <Network />
      <Commitment />
      <Bridge />
      <Advantages />
      <ContactBlock />
      <Closing />
    </main>
  )
}
