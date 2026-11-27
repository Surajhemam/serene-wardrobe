import model01Neutral from '../assets/models/model-01-neutral.png';
import model02Sky from '../assets/models/model-02-sky.png';
import model03Cream from '../assets/models/model-03-cream.png';
import model04Terracotta from '../assets/models/model-04-terracotta.png';
import model05Ink from '../assets/models/model-05-ink.png';
import model06Ivory from '../assets/models/model-06-ivory.png';

import look01Neutral from '../assets/outfits/look-01-neutral.png';
import look02Sky from '../assets/outfits/look-02-sky.png';
import look03Cream from '../assets/outfits/look-03-cream.png';
import look04Terracotta from '../assets/outfits/look-04-terracotta.png';
import look05Ink from '../assets/outfits/look-05-ink.png';
import look06Ivory from '../assets/outfits/look-06-ivory.png';

export interface OutfitProductItem {
  name: string;
  price: string;
}

export interface LookCollectionInfo {
  season: string;
  capsule: string;
  palette: string;
  description: string;
  totalPrice: string;
  pieces: string[];
  products: OutfitProductItem[];
}

export interface EditorialLook {
  id: string;
  index: number;
  slug: string;
  name: string;
  subtitle: string;
  modelImage: string;
  outfitImage: string;
  collection: LookCollectionInfo;
}

export const EDITORIAL_LOOKS: EditorialLook[] = [
  {
    id: 'look-01',
    index: 1,
    slug: 'neutral',
    name: 'Sandstone Tailored',
    subtitle: 'Look 01 — Monochrome Beige',
    modelImage: model01Neutral,
    outfitImage: look01Neutral,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 01 — Quiet Form',
      palette: 'Warm Sand, Cream & Tan',
      description:
        'Single-breasted wool-blend blazer paired with wide-leg pleated trousers and supple tan leather slide sandals.',
      totalPrice: '€1,480',
      pieces: [
        'Single-Breasted Tailored Blazer',
        'Pleated Wide-Leg Trousers',
        'Tan Leather H-Strap Slides',
      ],
      products: [
        { name: 'Single-Breasted Tailored Blazer', price: '€690' },
        { name: 'Pleated Wide-Leg Trousers', price: '€430' },
        { name: 'Tan Leather H-Strap Slides', price: '€360' },
      ],
    },
  },
  {
    id: 'look-02',
    index: 2,
    slug: 'sky',
    name: 'Sky & Ecru Denim',
    subtitle: 'Look 02 — Relaxed Utility',
    modelImage: model02Sky,
    outfitImage: look02Sky,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 02 — Everyday Ease',
      palette: 'Washed Sky, Ecru & Chalk',
      description:
        'Cropped light-wash denim jacket layered with high-rise ecru wide-leg jeans and minimalist white leather sneakers.',
      totalPrice: '€920',
      pieces: [
        'Cropped Light-Wash Denim Jacket',
        'Ecru Wide-Leg Jeans',
        'White Leather Low-Top Sneakers',
      ],
      products: [
        { name: 'Cropped Light-Wash Denim Jacket', price: '€360' },
        { name: 'Ecru Wide-Leg Jeans', price: '€280' },
        { name: 'White Leather Low-Top Sneakers', price: '€280' },
      ],
    },
  },
  {
    id: 'look-03',
    index: 3,
    slug: 'cream',
    name: 'Oatmeal Linen',
    subtitle: 'Look 03 — Sunlit Structure',
    modelImage: model03Cream,
    outfitImage: look03Cream,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 03 — Natural Weave',
      palette: 'Oatmeal, Flax & Raffia',
      description:
        'Sleeveless buttoned linen waistcoat matched with fluid wide-leg linen trousers and woven raffia slide sandals.',
      totalPrice: '€1,040',
      pieces: [
        'Buttoned Linen Waistcoat',
        'Pleated Linen Wide-Leg Trousers',
        'Woven Raffia H-Strap Slides',
      ],
      products: [
        { name: 'Buttoned Linen Waistcoat', price: '€340' },
        { name: 'Pleated Linen Wide-Leg Trousers', price: '€390' },
        { name: 'Woven Raffia H-Strap Slides', price: '€310' },
      ],
    },
  },
  {
    id: 'look-04',
    index: 4,
    slug: 'terracotta',
    name: 'Champagne & Noir',
    subtitle: 'Look 04 — Evening Satin',
    modelImage: model04Terracotta,
    outfitImage: look04Terracotta,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 04 — After Dusk',
      palette: 'Champagne Silk & Obsidian',
      description:
        'Bias-draped champagne satin camisole paired with a fluid black satin midi skirt and delicate ankle-strap heels.',
      totalPrice: '€1,190',
      pieces: [
        'Cowl-Neck Champagne Satin Camisole',
        'Black Satin Bias Midi Skirt',
        'Minimalist Ankle-Strap Heeled Sandals',
      ],
      products: [
        { name: 'Cowl-Neck Champagne Satin Camisole', price: '€320' },
        { name: 'Black Satin Bias Midi Skirt', price: '€480' },
        { name: 'Minimalist Ankle-Strap Heeled Sandals', price: '€390' },
      ],
    },
  },
  {
    id: 'look-05',
    index: 5,
    slug: 'ink',
    name: 'Ivory & Camel Knit',
    subtitle: 'Look 05 — Tactile Warmth',
    modelImage: model05Ink,
    outfitImage: look05Ink,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 05 — Soft Volume',
      palette: 'Ivory, Camel & Warm Suede',
      description:
        'Chunky cable-knit crewneck sweater tucked softly into a ribbed camel knit midi skirt with suede block-heel boots.',
      totalPrice: '€1,360',
      pieces: [
        'Ivory Cable-Knit Crewneck Sweater',
        'Ribbed Camel Knit Midi Skirt',
        'Camel Suede Block-Heel Ankle Boots',
      ],
      products: [
        { name: 'Ivory Cable-Knit Crewneck Sweater', price: '€460' },
        { name: 'Ribbed Camel Knit Midi Skirt', price: '€380' },
        { name: 'Camel Suede Block-Heel Ankle Boots', price: '€520' },
      ],
    },
  },
  {
    id: 'look-06',
    index: 6,
    slug: 'ivory',
    name: 'Ink & Charcoal',
    subtitle: 'Look 06 — Sculpted Edge',
    modelImage: model06Ivory,
    outfitImage: look06Ivory,
    collection: {
      season: 'Autumn / Winter ’26',
      capsule: 'Capsule 06 — Urban Atelier',
      palette: 'Jet Leather & Charcoal Wool',
      description:
        'Asymmetric grain-leather moto jacket styled with tailored charcoal wool trousers and lug-sole Chelsea boots.',
      totalPrice: '€2,150',
      pieces: [
        'Asymmetric Black Leather Moto Jacket',
        'Charcoal Pleated Wool Trousers',
        'Black Lug-Sole Chelsea Boots',
      ],
      products: [
        { name: 'Asymmetric Black Leather Moto Jacket', price: '€1,180' },
        { name: 'Charcoal Pleated Wool Trousers', price: '€450' },
        { name: 'Black Lug-Sole Chelsea Boots', price: '€520' },
      ],
    },
  },
];
