import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { WidgetProps, SalesData } from '../../types';

const MOCK_SALES: SalesData[] = [
  { name: 'Selin Y.', location: 'İstanbul', item: 'Kasap Sucuk 450 Gr', timeAgo: '2dk önce', avatarUrl: 'components/widgets/wood-meat.png' },
  { name: 'Mert K.', location: 'Ankara', item: 'Kestane Balı', timeAgo: '5dk önce', avatarUrl: 'components/widgets/wood-honey.png' },
  { name: 'Elif R.', location: 'İzmir', item: 'Toz Tatı Biber 250 Gr', timeAgo: '12dk önce', avatarUrl: 'components/widgets/wood-spice.png' },
  { name: 'Can T.', location: 'Antalya', item: 'Salamura İnek Köy Peyniri', timeAgo: '1dk önce', avatarUrl: 'components/widgets/wood-cheese.png' },
];

const RecentPurchaseWidget: React.FC<WidgetProps> = ({ className }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % MOCK_SALES.length);
        setIsVisible(true);
      }, 600); // Wait for exit animation
    }, 5000);

    return () => clearInterval(cycle);
  }, []);

  const data = MOCK_SALES[currentIndex];

  return (
    <div className={`${className} flex items-center justify-center w-full`}>
      {/* Wood Plank Container */}
      <div
        className={`
          relative w-full max-w-[340px] px-6 py-4
          rounded-sm
          shadow-[0_10px_30px_rgba(0,0,0,0.3)]
          transition-all duration-700 transform origin-top
          ${isVisible ? 'rotate-0 opacity-100 translate-y-0' : 'rotate-3 opacity-0 translate-y-4'}
        `}
        style={{
          backgroundColor: '#5D4037',
          backgroundImage: `
            
          `,
          borderBottom: '4px solid #3E2723'
        }}
      >
        {/* Nails */}
        <div className="absolute top-2 left-2 w-2 h-2 rounded-full bg-[#3E2723] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"></div>
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#3E2723] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"></div>
        <div className="absolute bottom-2 left-2 w-2 h-2 rounded-full bg-[#3E2723] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"></div>
        <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-[#3E2723] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"></div>

        {/* Content */}
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#3E2723]">
              <img src={data.avatarUrl} alt="User" className="w-full h-full object-cover opacity-90 sepia-[.3]" />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-baseline mb-1">
              <h3 className="text-[#FFCC80] font-bold text-sm truncate font-serif tracking-wide">{data.name}</h3>
              <span className="text-[11px] text-[#D7CCC8] bg-[#3E2723] px-1.5 py-0.5 rounded opacity-70">{data.timeAgo}</span>
            </div>

            <p className="text-[#EFEBE9] text-xs leading-tight mb-1">
              <span className="font-semibold text-[#FFB74D]">{data.item}</span> satın aldı.
            </p>

            <div className="flex items-center gap-1 text-[10px] text-[#A1887F]">
              <MapPin size={10} />
              <span>{data.location}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentPurchaseWidget;