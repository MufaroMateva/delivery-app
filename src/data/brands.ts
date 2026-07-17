import { Product } from '../types';

export const BRANDS: Product[] = [
  {
    id: 'castle',
    name: 'Castle Lager',
    type: 'Lager',
    price: 1.00,
    packSizes: ['340ml Can', '500ml Can', '750ml Quart'],
    selectedPackSize: '340ml Can',
    imageColor: 'linear-gradient(135deg, #1C355E 0%, #D4AF37 100%)', // Blue & Gold
    description: 'The taste of friendship. A balanced golden lager dry-hopped with local hops for an crisp, rich flavor.',
    alcoholByVolume: '5.0%'
  },
  {
    id: 'lion',
    name: 'Lion Lager',
    type: 'Lager',
    price: 1.00,
    packSizes: ['340ml Can', '500ml Can', '750ml Quart'],
    selectedPackSize: '340ml Can',
    imageColor: 'linear-gradient(135deg, #D9A441 0%, #221F1D 100%)', // Lion Golden & Charcoal
    description: 'Rich, rewarding taste. A bold golden lager with a distinct, smooth, deep malt character.',
    alcoholByVolume: '5.0%'
  },
  {
    id: 'zambezi',
    name: 'Zambezi Lager',
    type: 'Lager',
    price: 1.20,
    packSizes: ['330ml Can', '500ml Can', '750ml Quart'],
    selectedPackSize: '330ml Can',
    imageColor: 'linear-gradient(135deg, #0D5C34 0%, #D9A441 100%)', // Safari Green & Gold
    description: "Zimbabwe's Own Lager. Highly refreshing, crisp, and clean—designed specifically for the African climate.",
    alcoholByVolume: '4.7%'
  },
  {
    id: 'black-label',
    name: 'Carling Black Label',
    type: 'Lager',
    price: 1.10,
    packSizes: ['340ml Can', '500ml Can', '750ml Quart'],
    selectedPackSize: '340ml Can',
    imageColor: 'linear-gradient(135deg, #D92525 0%, #111111 100%)', // Red & Black
    description: 'Lusty, robust, full-bodied. A award-winning strong beer designed for those who appreciate full-flavored maltiness.',
    alcoholByVolume: '5.5%'
  },
  {
    id: 'golden-pilsener',
    name: 'Golden Pilsener',
    type: 'Lager',
    price: 1.00,
    packSizes: ['340ml Bottle', '500ml Can', '750ml Quart'],
    selectedPackSize: '340ml Bottle',
    imageColor: 'linear-gradient(135deg, #D4AF37 0%, #FAF6EF 100%)', // Gold & Warm White
    description: 'The smooth alternative. A premium crisp Pilsener style lager brewed with high-quality malts for an elegant finish.',
    alcoholByVolume: '4.8%'
  },
  {
    id: 'eagle',
    name: 'Eagle Lager',
    type: 'Lager',
    price: 0.90,
    packSizes: ['340ml Bottle', '750ml Quart'],
    selectedPackSize: '340ml Bottle',
    imageColor: 'linear-gradient(135deg, #C1622D 0%, #D9A441 100%)', // Burnt Amber & Gold
    description: 'Brewed from the finest locally-grown sorghum in Zimbabwe. A refreshing, dry lager with crisp character.',
    alcoholByVolume: '5.0%'
  },
  {
    id: 'bohlingers',
    name: 'Bohlingers Lager',
    type: 'Lager',
    price: 0.90,
    packSizes: ['340ml Bottle', '750ml Quart'],
    selectedPackSize: '340ml Bottle',
    imageColor: 'linear-gradient(135deg, #4A3E3D 0%, #D9A441 100%)', // Earthy Brown & Gold
    description: 'Distinctively dry. A premium dry-style lager with a refined dry finish and rich aroma.',
    alcoholByVolume: '4.8%'
  },
  {
    id: 'chibuku',
    name: 'Chibuku (Super / Traditional)',
    type: 'Traditional',
    price: 0.80,
    packSizes: ['1L Chibuku Super', '1.25L Scud Traditional'],
    selectedPackSize: '1L Chibuku Super',
    imageColor: 'linear-gradient(135deg, #104C91 0%, #FFFFFF 100%)', // Chibuku Blue & White
    description: "The people's beer. A traditional sorghum commercial beer that is rich, thick, and fermenting in the pack.",
    alcoholByVolume: '4.0%'
  }
];

export const CONFIG = {
  DELIVERY_FEE_UNDER_THRESHOLD: 3.00,
  DELIVERY_FEE_THRESHOLD_ITEMS: 10,
  FREE_DELIVERY_VALUE: 0.00
};
