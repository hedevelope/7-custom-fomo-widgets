import React, { useEffect, useState } from 'react';
import { WidgetProps } from '../../types';

const CARDS = [
  {
    id: 1,
    type: 'stock',
    icon: <img src="components/widgets/wood-cheese.png" alt="" className="w-12 h-12" />,
    color: 'teal',
    title: 'Stok Alarmı',
    badge: 'Son 3',
    text: '"Kars Taze Kaşar Peyniri" tükenmek üzere'
  },
  {
    id: 2,
    type: 'cart',
    icon: <img src="components/widgets/wood-spice.png" alt="" className="w-12 h-12" />,
    color: '',
    title: 'Sepet Hareketleri',
    badge: null,
    text: '12 kişi şu an sepetine ekledi'
  },
  {
    id: 3,
    type: 'fav',
    icon: <img src="components/widgets/wood-meat.png" alt="" className="w-12 h-12" />,
    color: '',
    title: 'Günün Favorisi',
    badge: null,
    text: 'Bugün 45 kişi favoriledi'
  }
];

const StockWidget: React.FC<WidgetProps> = ({ className }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger initial entrance animation
    const loadTimer = setTimeout(() => setIsLoaded(true), 100);

    // Auto-rotate the stack every 4 seconds
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CARDS.length);
    }, 4000);

    return () => {
      clearTimeout(loadTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={`${className} flex items-center justify-center w-full h-full min-h-[160px]`}>
      {/* 
        Container needs relative positioning to hold absolute cards.
        Height is constrained to keep the stack tight.
      */}
      <div className="relative w-full max-w-[320px] h-[100px]">
        {CARDS.map((card, index) => {
          // Calculate the relative position of the card in the stack (0, 1, or 2)
          const position = (index - activeIndex + CARDS.length) % CARDS.length;

          // Define styles for each position in the stack
          let style = {};

          if (position === 0) {
            // Front Card
            style = {
              zIndex: 30,
              transform: 'scale(1) translateY(0)',
              opacity: 1
            };
          } else if (position === 1) {
            // Middle Card
            style = {
              zIndex: 20,
              transform: 'scale(0.96) translateY(12px)',
              opacity: isLoaded ? 0.6 : 0 // Fade in on load
            };
          } else {
            // Back Card
            style = {
              zIndex: 10,
              transform: 'scale(0.92) translateY(24px)',
              opacity: isLoaded ? 0.3 : 0 // Fade in on load
            };
          }

          // Define color themes
          const colorTheme = {
            red: { accent: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-600', badge: 'bg-red-100 text-red-700' },
            teal: { accent: 'bg-teal-500', bg: 'bg-teal-50', text: 'text-teal-600', badge: 'bg-teal-100 text-teal-700' },
            rose: { accent: 'bg-rose-500', bg: 'bg-rose-50', text: 'text-rose-500', badge: 'bg-rose-100 text-rose-700' }
          }[card.color] || { accent: 'bg-gray-500', bg: 'bg-gray-50', text: 'text-gray-600', badge: '' };

          return (
            <div
              key={card.id}
              className={`
                absolute inset-0 
                bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-stone-100
                p-4 flex items-center gap-4
                transition-all duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]
              `}
              style={style}
            >

              {/* Icon */}
              <div className={`w-10 h-10 ${colorTheme.text} rounded-xl flex items-center justify-center shrink-0`}>
                {card.icon}
              </div>

              {/* Text Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-stone-800 text-xs uppercase tracking-wide">{card.title}</h3>
                  {card.badge && (
                    <span className={`text-[10px] font-bold ${colorTheme.badge} px-2 py-0.5 rounded-full animate-pulse`}>
                      {card.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-stone-500 truncate font-medium">{card.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StockWidget;