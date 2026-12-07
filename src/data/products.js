// Données reprises du « catalogue Afronova vegetables ».
// Les noms, familles, conditionnements et poids sont ceux du PDF.
// `fam` sert uniquement au filtre du site.
const CARTON = 'CAISSES EN CARTON / CARTON BOX\n/ CAJA DE CARTÓN'
const BOIS = 'CAISSES EN BOIS / WOODEN BOX\n/ CAJA DE MADERA'
const PALOX = 'CAISSES BOIS PALOX / PALOX WOODEN CASE\n/ ESTUCHE DE MADERA PALOX'
const SACHET = 'SACHET EN PLASTIQUE / PLASTIC BAG\n/ BOLSA PLASTICA'
const BARQUETTE = 'BARQUETTE ALIMENTAIRE / FOOD PLASTIC\nTRAY / BANDEJA DE COMIDA'
const FILET = 'SAC FILET / MESH BAG / BOLSA DE MALLA'

const CHOUX = 'CHOUX / CABBAGE FAMILY / FAMILIA DE LA COLES'
const COURGE = 'COURGE / SQUASH / CALABAZA'
const LEGUMINEUSE = 'LEGUMINEUSE / LEGUMINOUS / LEGUMINOSAS'
const RACINES = 'LEGUMES RACINES / ROOT VEGETABLES / VERDURAS DE RAÍZ'
const FRUITS = 'LEGUMES FRUITS  / FRUIT VEGETABLES / FRUTA VEGETALES'

const img = (n) => `img/cat/${n}_img.jpg`
const wheel = (n) => `img/cat/${n}_wheel.jpg`
const life = (p) => `img/cat/${p}_life.jpg`

export const FAMILIES = ['cabbage', 'squash', 'legume', 'root', 'fruit']

export const products = [
  {
    id: 'cauliflower', fam: 'cabbage', size: 'xl', packageIcon: true,
    img: img('p3_0'), wheel: wheel('p3_0'), life: life('p3'),
    titles: ['CHOUX FLEUR / CAULIFLOWER / COLIFLOR'], family: CHOUX,
    rows: [
      ['Caisses en carton\nCarton Box / Caja de carton', '6 - 8 Pieces'],
      ['Caisses en carton\nCarton Box / Caja de carton', '6 - 8 Pieces'],
    ],
  },
  {
    id: 'zucchini', fam: 'squash', size: 'md',
    img: img('p4_0'), wheel: wheel('p4_0'),
    titles: [
      'COURGETTE NOIR / BLACK ZUCCHINI / CALABACIN NEGRO',
      'COURGETTE BLANCHE / WHITE ZUCCHINI / CALABACIN BLANCO',
    ],
    family: COURGE,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'round-zucchini', fam: 'squash', size: 'md',
    img: img('p4_1'), wheel: wheel('p4_1'),
    titles: ['COURGETTE ROND / ROUND ZUCCHINI / CALABACIN REDONDO'], family: COURGE,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'cabbage', fam: 'cabbage', size: 'xl',
    img: img('p5_0'), wheel: wheel('p5_0'), life: life('p5'),
    titles: ['CHOUX POMME / CABBAGE / REPOLLO'], family: CHOUX,
    rows: [[CARTON, '6 - 8 Pieces'], [BOIS, '6 - 8 Pieces']],
  },
  {
    id: 'pumpkin', fam: 'squash', size: 'md',
    img: img('p6_0'), wheel: wheel('p6_0'), life: life('p6'),
    titles: [
      'POTIRON / PUMPKIN / CALABAZA',
      'POTIMARRON / RED KURI SQUASH / KURI ROJO',
      'COURGE MUSQUEE / BUTTERNUT / CALABAZA MADURA',
    ],
    family: COURGE,
    rows: [[PALOX, '450kg - 500kg'], [BOIS, '6 - 8 - 12 Pieces']],
  },
  {
    id: 'flat-beans', fam: 'legume', size: 'lg',
    img: img('p7_0'), wheel: wheel('p7_0'),
    titles: ['HARICOT COCO PLAT / FLAT BEANS / JUDIA HELDA'], family: LEGUMINEUSE,
    rows: [[CARTON, '4kg'], [BOIS, '4kg'], [SACHET, '500g']],
  },
  {
    id: 'peas', fam: 'legume', size: 'lg',
    img: img('p7_1'), wheel: wheel('p7_1'),
    titles: ['PETIT POIS / PEAS / PEQUEÑOS GUISANTES'], family: LEGUMINEUSE,
    rows: [[CARTON, '4kg'], [BOIS, '4kg']],
  },
  {
    id: 'fava', fam: 'legume', size: 'xl',
    img: img('p8_0'), wheel: wheel('p8_0'), life: life('p8'),
    titles: ['FEVE / FAVA BEANS / HABAS'], family: LEGUMINEUSE,
    rows: [[CARTON, '4kg'], [BOIS, '4kg']],
  },
  {
    id: 'french-bean', fam: 'legume', size: 'lg',
    img: img('p9_0'), wheel: wheel('p9_0'), life: life('p9'),
    titles: ['HARICOT VERT FILET / CLIMBING FRENCH BEAN / JUDÍA VERDE'], family: LEGUMINEUSE,
    rows: [[CARTON, '4kg'], [BOIS, '4kg'], [SACHET, '500g']],
  },
  {
    id: 'turnip', fam: 'root', size: 'lg',
    img: img('p10_0'), wheel: wheel('p10_0'),
    titles: ['NAVET / TURNIP / NABO'], family: RACINES,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'parsnip', fam: 'root', size: 'lg',
    img: img('p10_1'), wheel: wheel('p10_1'),
    titles: ['PANAIS / PARSNIP / CHIRIVÍA'], family: RACINES,
    rows: [[CARTON, '4kg - 5kg'], [BOIS, '4kg - 5kg']],
  },
  {
    id: 'cucumber', fam: 'fruit', size: 'lg',
    img: img('p11_0'), wheel: wheel('p11_0'), life: life('p11'),
    titles: ['CONCOMBRE / CUCUMBER / PEPINO'], family: FRUITS,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'eggplant', fam: 'fruit', size: 'lg',
    img: img('p12_1'), wheel: wheel('p12_1'),
    titles: ['AUBERGINE / EGGPLANT / BERENJENA'], family: FRUITS,
    rows: [[PALOX, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'fennel', fam: 'fruit', size: 'lg',
    img: img('p12_0'), wheel: wheel('p12_0'),
    titles: ['FENOUIL / FENNEL / HINOJO'], family: FRUITS,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'tomato', fam: 'fruit', size: 'md',
    img: img('p13_0'), wheel: wheel('p13_0'),
    titles: ['TOMATE RONDE / ROUND TOMATO / TOMATE REDONDO', 'TOMATE GRAPPE / TOMATO CLUSTER / RACIMO DE TOMATE'],
    family: FRUITS,
    rows: [[CARTON, '5kg - 6kg'], [BOIS, '5kg - 6kg'], [BARQUETTE, '250g - 500g - 1kg']],
  },
  {
    id: 'cherry-tomato', fam: 'fruit', size: 'sm',
    img: img('p13_1'), wheel: wheel('p13_1'),
    titles: [
      'TOMATE OLIVETTE CERISE / CHERRY OLIVET TOMATO / PLUM TOMATO',
      'TOMATE RONDE CERISE / CHERRY TOMATO ROUND / TOMATO CHERRY REDONDO',
    ],
    family: FRUITS,
    rows: [[CARTON, '3kg'], [CARTON, '5kg'], [BARQUETTE, '250g - 500g']],
  },
  {
    id: 'carrot', fam: 'root', size: 'lg',
    img: img('p14_0'), wheel: wheel('p14_0'),
    titles: ['CAROTTE / CARROT / ZANAHORIA'], family: RACINES,
    rows: [[PALOX, '4kg - 5kg'], [BOIS, '4kg - 5kg']],
  },
  {
    id: 'onion', fam: 'root', size: 'lg',
    img: img('p14_1'), wheel: wheel('p14_1'),
    titles: ['OIGNON / ONION / CEBOLLA'], family: RACINES,
    rows: [[FILET, '10KG - 25KG'], ['BIG BAG', '650kg']],
  },
  {
    id: 'beet', fam: 'root', size: 'lg',
    img: img('p15_0'), wheel: wheel('p15_0'),
    titles: ['BETTRAVE / BEET / REMOLACHA'], family: RACINES,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'potato', fam: 'root', size: 'lg',
    img: img('p15_1'), wheel: wheel('p15_1'),
    titles: ['POMME DE TERRE / POTATO / PATATA'], family: RACINES,
    rows: [[FILET, '10kg - 25kg'], ['BIG BAG', '650kg']],
  },
  {
    id: 'sweet-potato', fam: 'root', size: 'lg',
    img: img('p16_0'), wheel: wheel('p16_0'), life: life('p16'),
    titles: ['PATATE DOUCE / YAM / PATATA DULCE'], family: RACINES,
    rows: [[CARTON, '5kg - 6kg'], [BOIS, '5kg - 6kg']],
  },
  {
    id: 'artichoke', fam: 'fruit', size: 'lg',
    img: img('p17_0'), wheel: wheel('p17_0'),
    titles: ['ARTICHAUT / ARTICHOKE / ALCACHOFA'], family: FRUITS,
    rows: [[CARTON, '12 - 15 Pieces'], [BOIS, '12 - 15 Pieces']],
  },
  {
    id: 'leek', fam: 'fruit', size: 'lg',
    img: img('p17_1'), wheel: wheel('p17_1'),
    titles: ['POIREAU / LEEK / PUERRO'], family: FRUITS,
    rows: [[CARTON, '5kg'], [BOIS, '5kg']],
  },
  {
    id: 'california-pepper', fam: 'fruit', size: 'lg',
    img: img('p18_0'), wheel: wheel('p18_0'), life: life('p18'),
    titles: ['POIVRON CALIFORNIA / CALIFORNIA PEPPER / PIMIENTA DE CALIFORNIA'], family: FRUITS,
    rows: [
      [CARTON, '5kg'],
      [BOIS, '5kg'],
      [SACHET, '500g'],
      ['EMBALLAGE TRICOLORE / TRICOLOR PACKAGING\n/ TRESCOLORES', ''],
    ],
  },
  {
    id: 'white-pepper', fam: 'fruit', size: 'sm',
    img: img('p19_0'), wheel: wheel('p19_0'),
    titles: [
      '- POIVRON BLANC / WHITE PEPPER / PIMIENTA BLANCA',
      '- POIVRON VERT LONG / SWEET LONG GREEN PEPPER / PIMIENTO VERDE',
    ],
    family: FRUITS,
    rows: [[CARTON, '5kg'], [BOIS, '5kg'], [SACHET, '500g']],
  },
  {
    id: 'kapia-pepper', fam: 'fruit', size: 'md',
    img: img('p19_1'), wheel: wheel('p19_1'),
    titles: [
      '- POIVRON KAPIA / KAPIA PEPPER / PIMIENTA KAPIA',
      '- PIMENT STARTER / STARTER PEPPER / PIMIENTA STARTER',
    ],
    family: FRUITS,
    rows: [[CARTON, '4kg - 5kg'], [BOIS, '4kg - 5kg'], [SACHET, '500g']],
  },
  {
    id: 'sharp-pepper', fam: 'fruit', size: 'md',
    img: img('p20_0'), wheel: wheel('p20_0'), life: life('p20'),
    titles: [
      'PIMENT SAHIM ROUGE / SHARP RED PEPPER / GUINDILLA',
      'PIMENT SAHIM VERT / SHARP GREEN PEPPER / GUINDILLA',
    ],
    family: FRUITS,
    rows: [[CARTON, '5kg'], [BOIS, '5kg'], [SACHET, '500g']],
  },
  {
    id: 'broccoli', fam: 'cabbage', size: 'lg',
    img: img('p21_0'), wheel: wheel('p21_0'), life: life('p21'),
    titles: ['BROCOLI / BROCCOLI / BRÓCOLI'], family: CHOUX,
    rows: [[CARTON, '5kg'], [CARTON, '8kg']],
  },
]

/** Texte servant à la recherche : tous les noms + la famille, sans accents. */
export const searchIndex = products.map((p) => ({
  id: p.id,
  haystack: (p.titles.join(' ') + ' ' + p.family)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase(),
}))

export function normalize(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
}
