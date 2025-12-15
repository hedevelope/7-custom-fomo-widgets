import React from 'react';
import { Eye } from 'lucide-react';

interface LiveViewersWidgetProps {
  notification: {
    productName?: string;
    viewerCount?: number;
  };
  className?: string;
  style?: React.CSSProperties;
}

export const LiveViewersWidget: React.FC<LiveViewersWidgetProps> = ({ notification, className, style }) => {
  return (
    <div
      className={`flex items-center gap-3 bg-green-800 text-white px-5 py-3 rounded-full shadow-xl shadow-green-800/10 max-w-sm w-full relative ${className || ''}`}
      style={style}
    >
       <div className="relative flex items-center justify-center">
         <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
         <div className="relative bg-white/20 p-1.5 rounded-full">
            <Eye size={16} className="text-white" />
         </div>
       </div>
       <div>
         <p className="text-sm font-medium">
           <span className="font-bold text-amber-300">{notification.viewerCount} kişi</span> şu an bakıyor
         </p>
         <p className="text-xs text-stone-200 truncate max-w-[180px]">
           {notification.productName}
         </p>
       </div>
    </div>
  );
};

export default LiveViewersWidget;
