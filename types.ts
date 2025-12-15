export interface SalesData {
  name: string;
  location: string;
  item: string;
  timeAgo: string;
  avatarUrl: string;
}

export interface WidgetProps {
  className?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export enum WidgetType {
  RECENT_PURCHASE = 'RECENT_PURCHASE',
  LIVE_VIEWERS = 'LIVE_VIEWERS',
  TRUST_BADGE = 'TRUST_BADGE'
}

export interface FomoNotification {
  id: string;
  type: WidgetType;
  // Specific data fields depending on type
  customerName?: string;
  location?: string;
  productName?: string;
  productImage?: string;
  viewerCount?: number;
  rating?: number;
  totalReviews?: number;
}
