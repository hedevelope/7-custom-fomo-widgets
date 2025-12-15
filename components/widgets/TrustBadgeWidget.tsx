import React from 'react';
import { Leaf, Flame, Star } from 'lucide-react';

interface TrustBadgeWidgetProps {
  notification: {
    rating?: number;
    totalReviews?: number;
  };
  className?: string;
  style?: React.CSSProperties;
}

export const TrustBadgeWidget: React.FC<TrustBadgeWidgetProps> = ({ notification, className, style }) => {
  return (
    <div
      className={`flex items-start gap-4 bg-stone-100 border-l-4 border-amber-500 p-4 rounded-r-lg shadow-md max-w-sm w-full ${className || ''}`}
      style={style}
    >
      <div className="bg-white p-2 rounded-full shadow-sm shrink-0 text-amber-700 relative">
        <Leaf size={20} fill="currentColor" className="opacity-20 text-amber-700 absolute" />
        <Flame size={20} className="relative z-10 text-amber-500" fill="currentColor" />
      </div>
      <div>
        <h4 className="font-serif text-lg leading-tight text-stone-900">Güvenilir Üretici</h4>
        <p className="text-xs text-stone-600 mt-1 leading-relaxed">
          <strong className="text-stone-900">{notification.totalReviews}+</strong> mutlu müşterimize katılın ve doğal ürünleri destekleyin.
        </p>
        <div className="flex items-center gap-1 mt-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={12} className="text-amber-500 fill-amber-500" />
          ))}
          <span className="text-[10px] text-stone-500 ml-1 font-medium">({notification.rating}/5.0)</span>
        </div>
      </div>
    </div>
  );
};

export default TrustBadgeWidget;
