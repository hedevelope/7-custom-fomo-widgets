import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface RecentPurchaseCardProps {
  notification: {
    customerName?: string;
    location?: string;
    productName?: string;
    productImage?: string;
  };
  className?: string;
  style?: React.CSSProperties;
}

export const RecentPurchaseCard: React.FC<RecentPurchaseCardProps> = ({ notification, className, style }) => {
  return (
    <div
      className={`flex items-center gap-4 bg-white/95 backdrop-blur-sm border border-stone-200 p-4 rounded-xl shadow-lg shadow-stone-800/5 max-w-sm w-full relative group hover:border-stone-300 transition-colors ${className || ''}`}
      style={style}
    >
      <div className="relative shrink-0">
        <img
          src={notification.productImage}
          alt={notification.productName}
          className="w-14 h-14 rounded-lg object-cover shadow-sm"
        />
        <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1 rounded-full shadow-sm">
          <ShoppingBag size={10} />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-stone-900 truncate">
          {notification.customerName} - {notification.location}
        </p>
        <p className="text-xs text-stone-600 mt-0.5">
          <span className="font-semibold text-stone-800">{notification.productName}</span> satın aldı
        </p>
        <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-wider font-semibold">Şimdi</p>
      </div>
    </div>
  );
};

export default RecentPurchaseCard;
