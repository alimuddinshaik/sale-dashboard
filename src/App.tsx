import { useState } from 'react';
import './utils/chartSetup';
import { Dashboard } from './components/Dashboard';
import { AppLayout } from './components/Layout/AppLayout';
import { OrdersView } from './components/views/OrdersView';
import { LiveOpsView } from './components/views/LiveOpsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { MenuPerformanceView } from './components/views/MenuPerformanceView';
import { SettingsView } from './components/views/SettingsView';

function App() {
  const [currentView, setCurrentView] = useState('overview');

  const renderView = () => {
    switch (currentView) {
      case 'overview': return <Dashboard />;
      case 'live': return <LiveOpsView />;
      case 'analytics': return <AnalyticsView />;
      case 'menu': return <MenuPerformanceView />;
      case 'orders': return <OrdersView />;
      case 'settings': return <SettingsView />;
      default: return <Dashboard />;
    }
  };

  return (
    <AppLayout currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </AppLayout>
  );
}

export default App;
