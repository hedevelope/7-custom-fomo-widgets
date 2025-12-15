import { Product, FomoNotification, WidgetType } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Wildflower Raw Honey',
    price: 18.00,
    image: 'https://picsum.photos/id/312/400/400',
    category: 'Pantry',
    description: 'Unfiltered, golden nectar harvested from local meadows.'
  },
  {
    id: '2',
    name: 'Smoked Maple Bacon',
    price: 24.50,
    image: 'https://picsum.photos/id/292/400/400',
    category: 'Cured Meats',
    description: 'Slow-cured with real maple syrup and hickory smoke.'
  },
  {
    id: '3',
    name: 'Aged Clothbound Cheddar',
    price: 32.00,
    image: 'https://picsum.photos/id/431/400/400',
    category: 'Cheese',
    description: 'Cave-aged for 18 months. Crumbly, sharp, and nutty.'
  },
  {
    id: '4',
    name: 'Fig & Walnut Preserves',
    price: 14.00,
    image: 'https://picsum.photos/id/1080/400/400',
    category: 'Pantry',
    description: 'Perfect pairing for our aged cheeses on crusty bread.'
  }
];

// Data for Recent Purchases Stack
export const RECENT_PURCHASES_DATA: FomoNotification[] = [
  {
    id: 'rp1',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Zeynep A.',
    location: 'İstanbul',
    productName: 'Çiçek Balı',
    productImage: 'https://picsum.photos/id/312/100/100'
  },
  {
    id: 'rp2',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Ahmet K.',
    location: 'Ankara',
    productName: 'Doğal Fermente Sucuk',
    productImage: 'https://picsum.photos/id/292/100/100'
  },
  {
    id: 'rp3',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Elif Y.',
    location: 'İzmir',
    productName: 'Eski Kaşar Peyniri',
    productImage: 'https://picsum.photos/id/431/100/100'
  },
  {
    id: 'rp4',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Mert T.',
    location: 'Antalya',
    productName: 'İncir Reçeli',
    productImage: 'https://picsum.photos/id/1080/100/100'
  }
];

// Data for Live Viewers Stack
export const LIVE_VIEWERS_DATA: FomoNotification[] = [
  { id: 'lv1', type: WidgetType.LIVE_VIEWERS, productName: 'Eski Kaşar Peyniri', viewerCount: 24 },
  { id: 'lv2', type: WidgetType.LIVE_VIEWERS, productName: 'Organik İncir Reçeli', viewerCount: 18 },
  { id: 'lv3', type: WidgetType.LIVE_VIEWERS, productName: 'Tütsülenmiş Sucuk', viewerCount: 42 },
  { id: 'lv4', type: WidgetType.LIVE_VIEWERS, productName: 'Ekşi Maya', viewerCount: 12 }
];

// Data for Trust Badges Stack
export const TRUST_BADGES_DATA: FomoNotification[] = [
  { id: 'tb1', type: WidgetType.TRUST_BADGE, rating: 4.9, totalReviews: 1205 },
  { id: 'tb2', type: WidgetType.TRUST_BADGE, rating: 5.0, totalReviews: 850 },
  { id: 'tb3', type: WidgetType.TRUST_BADGE, rating: 4.8, totalReviews: 2100 },
  { id: 'tb4', type: WidgetType.TRUST_BADGE, rating: 4.9, totalReviews: 156 }
];

// Mixed Data for Simple Text Widget
export const SIMPLE_TEXT_DATA: FomoNotification[] = [
  {
    id: 'm1',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Ayşe M.',
    location: 'Bursa',
    productName: 'Keçi Peyniri',
    productImage: 'https://picsum.photos/id/493/100/100'
  },
  {
    id: 'm2',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Can S.',
    location: 'Trabzon',
    productName: 'Köy Ekmeği',
    productImage: 'https://picsum.photos/id/999/100/100'
  },
  {
    id: 'm3',
    type: WidgetType.RECENT_PURCHASE,
    customerName: 'Selin R.',
    location: 'Konya',
    productName: 'Petek Bal',
    productImage: 'https://picsum.photos/id/312/100/100'
  }
];
