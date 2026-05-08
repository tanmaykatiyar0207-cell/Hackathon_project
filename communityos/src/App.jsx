import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from './components/layout/Sidebar';
import TopNavbar from './components/layout/TopNavbar';
import Dashboard from './pages/Dashboard';
import AIAssistant from './pages/AIAssistant';
import Housing from './pages/Housing';
import Jobs from './pages/Jobs';
import Funding from './pages/Funding';
import Education from './pages/Education';
import Analytics from './pages/Analytics';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Landing from './pages/Landing';
import './index.css';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [currentPage, setCurrentPage] = React.useState('dashboard');
  const location = useLocation();

  // Update current page based on location
  React.useEffect(() => {
    const path = location.pathname.split('/').pop();
    if (path && path !== currentPage) {
      setCurrentPage(path);
    }
  }, [location, currentPage]);

  return (
    <div className="flex h-screen bg-background">
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="relative z-50"
      >
        <Sidebar 
          isOpen={sidebarOpen} 
          setIsOpen={setSidebarOpen}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </motion.div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNavbar sidebarOpen={sidebarOpen} />
        
        <main className="flex-1 overflow-y-auto relative">
          <div className="particle-bg"></div>
          <div className="grid-pattern absolute inset-0 opacity-30"></div>
          
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 p-6"
          >
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/housing" element={<Housing />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/funding" element={<Funding />} />
              <Route path="/education" element={<Education />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app/*" element={<AppLayout />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;