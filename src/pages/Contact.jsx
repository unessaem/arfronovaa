import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ContactBlock, Eyebrow, Rule } from '../components/Pieces.jsx'
import { products } from '../data/products.js'
import { Lines, useLang, usePageMeta } from '../i18n/index.jsx'
import { SITE, hasFormBackend, whatsappLink } from '../config.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const EMPTY = { name: '', company: '', email: '', phone: '', country: '', product: '', volume: '', message: '' }

function Field({ id, label, error, children }) {
  return (
    <p className={`field ${error ? 'field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <span className="field__error" role="alert">
          {error}
        </span>
      )}
    </p>
  )
}

export default function Contact() {
  usePageMeta('contact')
  const { t } = useLang()
  const [params] = useSearchParams()

  const preset = params.get('product') || ''
  const [values, setValues] = useState({ ...EMPTY, product: preset })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const productOptions = useMemo(
    () => products.map((p) => ({ id: p.id, label: p.titles[0] })),
    [],
  )

  const productLabel = productOptions.find((o) => o.id === values.product)?.label || t.contact.fields.productAny

  function validate() {
    const e = {}
    if (!values.name.trim()) e.name = t.contact.errorRequired
    if (!values.email.trim()) e.email = t.contact.errorRequired
    else if (!EMAIL_RE.test(values.email.trim())) e.email = t.contact.errorEmail
    if (!values.country.trim()) e.country = t.contact.errorRequired
    if (!values.message.trim()) e.message = t.contact.errorRequired
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function plainText() {
    return [
      `${t.contact.fields.name}: ${values.name}`,
      `${t.contact.fields.company}: ${values.company}`,
      `${t.contact.fields.email}: ${values.email}`,
      `${t.contact.fields.phone}: ${values.phone}`,
      `${t.contact.fields.country}: ${values.country}`,
      `${t.contact.fields.product}: ${productLabel}`,
      `${t.contact.fields.volume}: ${values.volume}`,
      '',
      values.message,
    ].join('\n')
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    // Sans clé Web3Forms, on ouvre le logiciel de messagerie du visiteur.
    if (!hasFormBackend()) {
      const subject = `${SITE.company} — ${productLabel}`
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText())}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `${SITE.company} — ${productLabel}`,
          from_name: values.name,
          replyto: values.email,
          ...values,
          product: productLabel,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error('rejected')
      setStatus('sent')
      setValues({ ...EMPTY })
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="contact-page">
      <section className="section contact-hero">
        <div className="container contact-hero__grid">
          <div>
            <Eyebrow>{t.contact.kicker}</Eyebrow>
            <Lines as="h1" className="big-title" text={t.contact.title} />
            <Rule />
          </div>
          <p className="text-justify contact-hero__intro">{t.contact.intro}</p>
        </div>
      </section>

      <section className="contact-main">
        <div className="container contact-main__grid">
          <div className="card card--form">
            <h2>{t.contact.formTitle}</h2>

            {status === 'sent' ? (
              <div className="notice notice--ok" role="status">
                <p>{t.contact.success}</p>
                <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="form__row">
                  <Field id="f-name" label={t.contact.fields.name} error={errors.name}>
                    <input id="f-name" name="name" autoComplete="name" value={values.name} onChange={set('name')} />
                  </Field>
                  <Field id="f-company" label={t.contact.fields.company}>
                    <input
                      id="f-company"
                      name="company"
                      autoComplete="organization"
                      value={values.company}
                      onChange={set('company')}
                    />
                  </Field>
                </div>

                <div className="form__row">
                  <Field id="f-email" label={t.contact.fields.email} error={errors.email}>
                    <input
                      id="f-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={set('email')}
                    />
                  </Field>
                  <Field id="f-phone" label={t.contact.fields.phone}>
                    <input
                      id="f-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={set('phone')}
                    />
                  </Field>
                </div>

                <div className="form__row">
                  <Field id="f-country" label={t.contact.fields.country} error={errors.country}>
                    <input
                      id="f-country"
                      name="country"
                      autoComplete="country-name"
                      value={values.country}
                      onChange={set('country')}
                    />
                  </Field>
                  <Field id="f-product" label={t.contact.fields.product}>
                    <select id="f-product" name="product" value={values.product} onChange={set('product')}>
                      <option value="">{t.contact.fields.productAny}</option>
                      {productOptions.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id="f-volume" label={t.contact.fields.volume}>
                  <input
                    id="f-volume"
                    name="volume"
                    value={values.volume}
                    placeholder={t.contact.fields.volumePlaceholder}
                    onChange={set('volume')}
                  />
                </Field>

                <Field id="f-message" label={t.contact.fields.message} error={errors.message}>
                  <textarea
                    id="f-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    placeholder={t.contact.fields.messagePlaceholder}
                    onChange={set('message')}
                  />
                </Field>

                {/* Piège à robots : invisible pour les visiteurs. */}
                <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" />

                {status === 'error' && (
                  <div className="notice notice--bad" role="alert">
                    {t.contact.errorNetwork}
                  </div>
                )}

                <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
                  {status === 'sending' ? t.contact.sending : t.contact.submit}
                </button>
              </form>
            )}
          </div>

          <aside className="contact-aside">
            <div className="card card--wa">
              <h2>{t.contact.whatsappTitle}</h2>
              <p>{t.contact.whatsappText}</p>
              <a
                className="btn btn--wa"
                href={whatsappLink(t.contact.whatsappPrefill)}
                target="_blank"
                rel="noreferrer"
              >
                {t.contact.whatsappBtn}
              </a>
            </div>

            <div className="card">
              <h2>{t.contact.infoTitle}</h2>
              <dl className="info">
                <dt>{t.contactBlock.phone}</dt>
                <dd>
                  <a href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a>
                </dd>
                <dt>{t.contactBlock.email}</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
                <dt>{t.contact.basedLabel}</dt>
                <dd>{t.contact.based}</dd>
                <dt>{t.contact.hoursLabel}</dt>
                <dd>{t.contact.hours}</dd>
                <dt>{t.contact.languagesLabel}</dt>
                <dd>{t.contact.languages}</dd>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <ContactBlock variant="cat" />
    </main>
  )
}
