// Coordonnées et réglages du site — modifiez uniquement ce fichier.
export const SITE = {
  company: 'AFRONOVA INVEST',

  phoneDisplay: '(+212) 0 660 023 613',
  phoneHref: '+212660023613',

  // Numéro WhatsApp au format international, sans "+" ni espaces.
  whatsapp: '212660023613',

  email: 'afronovainvest@gmail.com',

  linkedinLabel: 'Linkedin/afronova invest',
  // Collez ici l'URL exacte de la page LinkedIn pour la rendre cliquable.
  linkedinUrl: '',

  websiteLabel: 'www.afronovainvest.com',
  websiteUrl: 'https://www.afronovainvest.com',

  // ─────────────────────────────────────────────────────────────
  // FORMULAIRE DE CONTACT
  // 1. Allez sur https://web3forms.com (gratuit), saisissez
  //    afronovainvest@gmail.com et recevez une "Access Key".
  // 2. Collez-la entre les guillemets ci-dessous, puis republiez le site.
  // Tant que la clé est vide, le formulaire ouvre le logiciel de
  // messagerie du visiteur avec le message pré-rempli.
  // ─────────────────────────────────────────────────────────────
  web3formsKey: '',
}

export const hasFormBackend = () => Boolean(SITE.web3formsKey)

export function whatsappLink(text) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
}
