import React from 'react';
import { Check } from 'lucide-react';

interface SimpleTextWidgetProps {
  notification: {
    customerName?: string;
    productName?: string;
  };
  className?: string;
  style?: React.CSSProperties;
}

export const SimpleTextWidget: React.FC<SimpleTextWidgetProps> = ({ notification, className, style }) => {
  return (
    <div
      className={`flex items-center gap-2.5 px-4 py-2.5 bg-white/95 backdrop-blur-md rounded-full border border-stone-200 shadow-lg ${className || ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-5 h-5 rounded-full bg-green-500/10 text-green-700 shrink-0">
        <Check size={10} strokeWidth={3} />
      </div>
      <p className="text-sm text-stone-900 whitespace-nowrap">
        <span className="font-bold">{notification.customerName}</span> satın aldı <span className="font-serif italic text-green-700 font-semibold">{notification.productName}</span>
      </p>
    </div>
  );
};

export default SimpleTextWidget;
