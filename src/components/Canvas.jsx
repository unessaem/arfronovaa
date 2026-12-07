import { createContext, useContext } from 'react'

// Section « graphique » : l'illustration d'origine en arrière-plan et le texte
// en HTML, positionné avec les coordonnées exactes du PDF (en points).
// Les tailles de police sont en cqw pour rester proportionnelles à l'image.
const Ctx = createContext({ w: 1, h: 1 })

export function Canvas({ src, w, h, className = '', children, alt = '' }) {
  return (
    <div className={`canvas ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <img className="canvas__bg" src={src} alt={alt} />
      <Ctx.Provider value={{ w, h }}>{children}</Ctx.Provider>
    </div>
  )
}

// x, y : coin haut-gauche en pt ; size : taille de police en pt.
// align 'center' => x est le centre ; align 'right' => x est le bord droit.
export function T({ x, y, size, lh, align = 'left', className = '', style = {}, children, as: Tag = 'div' }) {
  const { w, h } = useContext(Ctx)
  const s = {
    position: 'absolute',
    top: `${(y / h) * 100}%`,
    fontSize: `${(size / w) * 100}cqw`,
    lineHeight: lh ? `${(lh / w) * 100}cqw` : 1.2,
    textAlign: align,
    whiteSpace: 'nowrap',
    ...style,
  }
  if (align === 'left') s.left = `${(x / w) * 100}%`
  if (align === 'right') s.right = `${((w - x) / w) * 100}%`
  if (align === 'center') {
    s.left = `${(x / w) * 100}%`
    s.transform = 'translateX(-50%)'
  }
  return (
    <Tag className={className} style={s}>
      {children}
    </Tag>
  )
}

// Bloc de largeur fixe (en pt) pour du texte justifié qui doit revenir à la ligne.
export function Box({ x, y, width, size, lh, className = '', style = {}, children }) {
  const { w, h } = useContext(Ctx)
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        left: `${(x / w) * 100}%`,
        top: `${(y / h) * 100}%`,
        width: `${(width / w) * 100}%`,
        fontSize: `${(size / w) * 100}cqw`,
        lineHeight: lh ? `${(lh / w) * 100}cqw` : 1.25,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
