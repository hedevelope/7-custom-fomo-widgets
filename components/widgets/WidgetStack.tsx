import React, { useEffect, useState } from 'react';

interface WidgetStackProps {
  notifications: any[];
  renderItem: (notification: any, props: any) => React.ReactNode;
  interval?: number;
}

export const WidgetStack: React.FC<WidgetStackProps> = ({ notifications, renderItem, interval = 4000 }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % notifications.length);
    }, interval);
    return () => clearInterval(timer);
  }, [notifications.length, interval]);

  return (
    <div className="relative w-full h-full">
      {notifications.map((item, index) => {
        const length = notifications.length;

        // Calculate offset from active index
        let offset = (index - activeIndex);
        if (offset < 0) offset += length;

        let style: React.CSSProperties = {};
        let wrapperClass = "absolute top-0 left-0 w-full flex justify-center transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]";

        if (offset === 0) {
           // Active
           style = { zIndex: 30, opacity: 1, transform: 'translateY(0) scale(1)', pointerEvents: 'auto' };
        } else if (offset === 1) {
           // Next
           style = { zIndex: 20, opacity: 0.6, transform: 'translateY(12px) scale(0.95)', pointerEvents: 'none' };
        } else if (offset === 2) {
           // Third
           style = { zIndex: 10, opacity: 0.3, transform: 'translateY(24px) scale(0.90)', pointerEvents: 'none' };
        } else if (offset === length - 1) {
           // Leaving
           style = { zIndex: 0, opacity: 0, transform: 'translateY(-40px) scale(1)', pointerEvents: 'none' };
        } else {
           // Hidden
           style = { zIndex: -1, opacity: 0, transform: 'translateY(40px) scale(0.8)', pointerEvents: 'none' };
        }

        return (
          <div key={item.id} className={wrapperClass} style={style}>
             {renderItem(item, {})}
          </div>
        );
      })}
    </div>
  );
};

export default WidgetStack;
