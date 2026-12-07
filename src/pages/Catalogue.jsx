import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Canvas, T, Box } from '../components/Canvas.jsx'
import { Category, ContactBlock, Rule } from '../components/Pieces.jsx'
import { FAMILIES, normalize, products } from '../data/products.js'
import { Lines, useLang, usePageMeta } from '../i18n/index.jsx'

const C = (n) => `img/cat/${n}`
const byLang = (lang, en, fr, es) => ({ en, fr, es })[lang]

function Cover() {
  const { t, lang } = useLang()
  const size = byLang(lang, 31.5, 29, 25.5)
  return (
    <section className="cat-cover">
      <Canvas src={C('cover.jpg')} w={593} h={842} alt="">
        <T x={296.5} y={201.5} size={size} lh={size * 1.2} align="center" as="h1" className="cover__title">
          <Lines text={t.catalogue.coverTitle} />
        </T>
        <T x={296.5} y={298} size={14} lh={20} align="center" className="cover__tagline">
          <Lines text={t.catalogue.coverTagline} />
        </T>
        <Box x={306.5} y={439} width={200} size={17} lh={37} className="cover__langs">
          {t.catalogue.langs.map((l, i) => (
            <div key={l}>
              <img src={C(`flag${i}.png`)} alt="" />
              {l}
            </div>
          ))}
        </Box>
      </Canvas>
    </section>
  )
}

function Categories() {
  const { t } = useLang()
  // Même ordre que la page 2 du catalogue (deux colonnes).
  const order = [0, 1, 3, 4, 2, 5]
  return (
    <section className="section cat-categories">
      <div className="container container--narrow">
        <p className="eyebrow">{t.categories.kicker}</p>
        <Lines as="h2" className="big-title" text={t.categories.title} />
        <Rule />
        <p className="text-justify cat-categories__intro">{t.categories.intro}</p>
        <div className="cat-categories__grid">
          {order.map((i) => (
            <Category index={i} key={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Product({ p }) {
  const { t } = useLang()
  return (
    <article className="product" id={p.id}>
      <div className="product__rule">
        <span />
        <img src="img/bro/logo.png" alt="Afronova Invest" />
      </div>

      <div className="product__top">
        <img className="product__img" src={p.img} alt={p.titles[0]} loading="lazy" />
        <div className={`product__head product__head--${p.size}`}>
          {p.titles.map((title) => (
            <h2 key={title}>{title}</h2>
          ))}
          <p className="product__family">{p.family}</p>
          <Link className="product__ask" to={`/contact?product=${p.id}`}>
            {t.catalogue.askProduct}
          </Link>
        </div>
      </div>

      <div className="product__bottom">
        <div className="product__pack">
          <h3 className="product__packtitle">
            {p.packageIcon && <img src={C('ic_package.png')} alt="" />}
            {t.catalogue.packaging}
          </h3>
          <table className="pack-table">
            <thead>
              <tr>
                <th>{t.catalogue.colType}</th>
                <th>{t.catalogue.colWeight}</th>
              </tr>
            </thead>
            <tbody>
              {p.rows.map(([type, weight], i) => (
                <tr key={i}>
                  <td>{type}</td>
                  <td>{weight}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pack-boxes">
            <div className="pack-box">
              <img className="pack-box__main" src={C('ic_route.png')} alt="" />
              <div>
                <Lines as="p" className="pack-box__label" text={t.catalogue.transport} />
                <div className="pack-box__icons pack-box__icons--sep">
                  <img src={C('ic_plane.png')} alt="Air" />
                  <img src={C('ic_ship.png')} alt="Sea" />
                  <img src={C('ic_truck.png')} alt="Road" />
                </div>
              </div>
            </div>
            <div className="pack-box">
              <img className="pack-box__main" src={C('ic_forklift.png')} alt="" />
              <div>
                <p className="pack-box__label">{t.catalogue.pallet}</p>
                <div className="pack-box__icons">
                  <figure>
                    <img src={C('ic_euro.png')} alt="" />
                    <figcaption>EURO</figcaption>
                  </figure>
                  <figure>
                    <img src={C('ic_inter.png')} alt="" />
                    <figcaption>INTER</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

        <img className="product__wheel" src={p.wheel} alt={t.catalogue.seasonality} loading="lazy" />
      </div>
    </article>
  )
}

export default function Catalogue() {
  usePageMeta('catalogue')
  const { t } = useLang()
  const [query, setQuery] = useState('')
  const [family, setFamily] = useState('all')

  const shown = useMemo(() => {
    const q = normalize(query)
    return products.filter((p) => {
      if (family !== 'all' && p.fam !== family) return false
      if (!q) return true
      return normalize(p.titles.join(' ') + ' ' + p.family).includes(q)
    })
  }, [query, family])

  const filtered = query !== '' || family !== 'all'

  return (
    <main className="catalogue">
      <Cover />
      <Categories />

      <div className="filters">
        <div className="container container--narrow filters__inner">
          <div className="field field--search">
            <label htmlFor="cat-search">{t.catalogue.searchLabel}</label>
            <input
              id="cat-search"
              type="search"
              value={query}
              placeholder={t.catalogue.searchPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="cat-family">{t.catalogue.familyLabel}</label>
            <select id="cat-family" value={family} onChange={(e) => setFamily(e.target.value)}>
              <option value="all">{t.catalogue.all}</option>
              {FAMILIES.map((f) => (
                <option key={f} value={f}>
                  {t.catalogue.families[f]}
                </option>
              ))}
            </select>
          </div>
          <p className="filters__count">
            {t.catalogue.count(shown.length, products.length)}
            {filtered && (
              <button
                type="button"
                className="filters__reset"
                onClick={() => {
                  setQuery('')
                  setFamily('all')
                }}
              >
                {t.catalogue.reset}
              </button>
            )}
          </p>
        </div>
      </div>

      {shown.length === 0 && (
        <div className="container container--narrow">
          <p className="catalogue__empty">{t.catalogue.empty}</p>
        </div>
      )}

      {shown.map((p) => (
        <section className="sheet" key={p.id}>
          <div className="container container--narrow">
            <Product p={p} />
          </div>
          {p.life && !filtered && <img className="sheet__life" src={p.life} alt="" loading="lazy" />}
        </section>
      ))}

      <ContactBlock variant="cat" />
    </main>
  )
}
