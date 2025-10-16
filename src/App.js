import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import MainContent from './components/MainContent';
import RightSidebar from './components/RightSidebar';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col lg:flex-row max-w-[1440px] mx-auto relative">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col transition-all duration-300">
        <TopNavbar onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex flex-col xl:flex-row flex-1 gap-2">
          <MainContent />
          <div className="hidden xl:block transition-all duration-300">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
