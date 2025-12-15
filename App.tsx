import React from 'react';
import CountdownWidget from './components/widgets/CountdownWidget';
import LiveViewersWidget from './components/widgets/LiveViewersWidget';
import RecentPurchaseCard from './components/widgets/RecentPurchaseCard';
import RecentPurchaseWidget from './components/widgets/RecentPurchaseWidget';
import SimpleTextWidget from './components/widgets/SimpleTextWidget';
import StockWidget from './components/widgets/StockWidget';
import TrustBadgeWidget from './components/widgets/TrustBadgeWidget';
import WidgetStack from './components/widgets/WidgetStack';
import {
  LIVE_VIEWERS_DATA,
  RECENT_PURCHASES_DATA,
  SIMPLE_TEXT_DATA,
  TRUST_BADGES_DATA
} from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-100 flex flex-col items-center justify-center p-4 md:p-8">



      <div className="max-w-6xl w-full space-y-16">

        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

            <div className="rounded-3xl p-8 flex items-center justify-center min-h-[250px] shadow-sm relative overflow-hidden bg-gradient-to-br from-stone-700 to-stone-800">
              <RecentPurchaseWidget />
            </div>

            <div className="bg-green-50 rounded-3xl p-8 flex items-center justify-center min-h-[250px] shadow-sm border border-green-100">
              <CountdownWidget />
            </div>

            <div className="bg-white rounded-3xl p-8 flex items-center justify-center min-h-[250px] shadow-sm border border-stone-200">
              <StockWidget />
            </div>

          </div>
        </div>

        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 justify-items-center">

            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
              <div className="w-full h-16 relative">
                <WidgetStack
                  notifications={SIMPLE_TEXT_DATA}
                  interval={3500}
                  renderItem={(item, props) => (
                    <SimpleTextWidget notification={item} {...props} />
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
              <div className="w-full h-32 relative flex justify-center">
                <WidgetStack
                  notifications={LIVE_VIEWERS_DATA}
                  interval={3000}
                  renderItem={(item, props) => (
                    <LiveViewersWidget notification={item} {...props} />
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
              <div className="w-full h-40 relative">
                <WidgetStack
                  notifications={TRUST_BADGES_DATA}
                  interval={5000}
                  renderItem={(item, props) => (
                    <TrustBadgeWidget notification={item} {...props} />
                  )}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
              <div className="w-full h-32 relative">
                <WidgetStack
                  notifications={RECENT_PURCHASES_DATA}
                  interval={4000}
                  renderItem={(item, props) => (
                    <RecentPurchaseCard notification={item} {...props} />
                  )}
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default App;