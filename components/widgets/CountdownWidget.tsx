import React, { useState, useEffect } from 'react';
import { Sun, Wheat } from 'lucide-react';
import { WidgetProps } from '../../types';

const CountdownWidget: React.FC<WidgetProps> = ({ className }) => {
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return { m: m.toString().padStart(2, '0'), s: s.toString().padStart(2, '0') };
  };

  const { m, s } = formatTime(timeLeft);
  const progress = (timeLeft / 3600) * 100;
  const circumference = 2 * Math.PI * 40; // r=40
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`${className} flex items-center justify-center`}>
      <div className="relative group cursor-default">
        {/* Sun Rays Background (Static) */}
        <div className="absolute inset-0 bg-green-200 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>

        <div className="relative bg-gradient-to-br from-green-50 to-green-100 rounded-full p-2 shadow-[0_8px_30px_rgba(34,197,94,0.2)] border border-green-100 w-44 h-44 flex flex-col items-center justify-center">

          {/* SVG Timer Ring */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg className="w-[200px] h-[200px] -rotate-90 transform">
              {/* Track */}
              <circle
                cx="87"
                cy="100"
                r="86"
                stroke="#BBF7D0"
                strokeWidth="4"
                fill="none"
              />
              {/* Progress */}
              <circle
                cx="87"
                cy="100"
                r="86"
                stroke="#22C55E"
                strokeWidth="4"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
          </div>

          {/* Inner Content */}
          <div className="z-10 text-center flex flex-col items-center gap-1">
            <div className="text-green-600 mb-1 animate-spin-slow" style={{ animationDuration: '10s' }}>
              <Sun size={20} />
            </div>

            <div className="text-3xl font-black text-green-900 font-mono tracking-tighter flex items-center gap-1">
              <span>{m}</span>
              <span className="text-green-400 text-xl animate-pulse">:</span>
              <span>{s}</span>
            </div>

            <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-widest text-green-700/60 bg-green-200/20 px-2 py-1 rounded-full mt-1">
              <Wheat size={10} />
              <span>Doğal İndirim Fırsatı</span>
            </div>
          </div>

          {/* Decorative Dots */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
          <div className="absolute left-4 top-1/2 -translate-y-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-1 h-1 bg-green-400 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default CountdownWidget;