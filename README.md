# Afronova Invest — site web (React + Vite)

Site en 3 pages, en anglais, français et espagnol.

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `#/` | La plaquette complète : couverture, qui sommes-nous, services, catégories, pourquoi nous choisir, certifications, processus, réseau, engagement qualité, atouts, contact |
| Catalogue | `#/catalogue` | Couverture, catégories, 28 fiches produits avec recherche et filtre par famille |
| Contact | `#/contact` | Formulaire de contact, bouton WhatsApp, coordonnées |

## Lancer le projet

```bash
npm install
npm run dev      # développement : http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # prévisualiser le dossier dist/
```

Le dossier `dist/` se met en ligne tel quel sur n'importe quel hébergement
statique (Hostinger, Netlify, Vercel, cPanel…). Les adresses utilisent un `#`
pour fonctionner partout sans configuration serveur.

## 1. Activer le formulaire de contact (5 minutes)

Tant que la clé n'est pas renseignée, le formulaire ouvre le logiciel de
messagerie du visiteur avec le message pré-rempli. Pour recevoir les messages
directement par e-mail :

1. Aller sur **https://web3forms.com** (gratuit, sans compte à créer).
2. Saisir `afronovainvest@gmail.com` et valider — une **Access Key** arrive par e-mail.
3. Ouvrir `src/config.js` et coller la clé :

```js
web3formsKey: 'votre-cle-ici',
```

4. `npm run build` et remettre `dist/` en ligne.

## 2. Modifier les coordonnées

Tout est dans **`src/config.js`** : téléphone, numéro WhatsApp, e-mail, site web.
Le champ `linkedinUrl` est vide : y coller l'adresse exacte de la page LinkedIn
la rendra cliquable (sinon le nom reste affiché en texte simple).

## 3. Modifier les textes

- `src/i18n/en.js`, `fr.js`, `es.js` — tous les textes de la plaquette et de l'interface.
- `src/data/products.js` — les 28 produits : noms, famille, conditionnements, poids.
- `public/img/` — les images extraites des PDF (`bro/` = plaquette, `cat/` = catalogue).

## Corrections faites par rapport aux PDF

Cinq points ont été corrigés ; dites-le si vous préférez le texte d'origine.

| Endroit | PDF | Site |
|---|---|---|
| Processus, étape 1 | « Suppler Selection » | « Supplier Selection » |
| Processus, étape 2 | « Qauality Verification » | « Quality Verification » |
| Chou-fleur | « COLIFLO » | « COLIFLOR » |
| Chou pommé | « CHOUX POMME / A / REPOLLO » | « CHOUX POMME / CABBAGE / REPOLLO » |
| Brocoli | famille « LEGUMES RACINES » | famille « CHOUX / CABBAGE FAMILY » |

## À confirmer

Le filtre du catalogue porte sur la **famille** du produit. Il n'y a pas encore
de filtre par **saison** : les mois de disponibilité n'existent que sous forme
d'image (la roue des saisons) dans le PDF. En fournissant les mois par produit,
ce filtre peut être ajouté.
