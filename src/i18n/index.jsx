import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './en.js'
import fr from './fr.js'
import es from './es.js'

export const DICTS = { en, fr, es }
export const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'es', label: 'ES', name: 'Español' },
]

const STORAGE_KEY = 'afronova.lang'
const LangContext = createContext({ lang: 'en', t: en, setLang: () => {} })

function readStored() {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY)
    if (v && DICTS[v]) return v
  } catch {
    /* stockage indisponible (navigation privée, cookies bloqués) */
  }
  try {
    const nav = (window.navigator.language || '').slice(0, 2).toLowerCase()
    if (DICTS[nav]) return nav
  } catch {
    /* ignore */
  }
  return 'en'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readStored)

  const setLang = useCallback((next) => {
    if (!DICTS[next]) return
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = DICTS[lang].htmlLang
  }, [lang])

  const value = useMemo(() => ({ lang, t: DICTS[lang], setLang }), [lang, setLang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

/** Met à jour le titre et la méta description de la page courante. */
export function usePageMeta(titleKey) {
  const { t } = useLang()
  useEffect(() => {
    document.title = t.pageTitle[titleKey]
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) {
      tag = document.createElement('meta')
      tag.setAttribute('name', 'description')
      document.head.appendChild(tag)
    }
    tag.setAttribute('content', t.metaDescription)
  }, [t, titleKey])
}

/** Rend un texte contenant des sauts de ligne "\n" sous forme de <br />. */
export function Lines({ text, as: Tag = 'span', ...rest }) {
  const parts = String(text).split('\n')
  return (
    <Tag {...rest}>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  )
}
