
import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DiscoverPage from './components/DiscoverPage';

const App: React.FC = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col bg-gray-900">
        <Header />
        <div className="flex-1 overflow-y-auto p-8">
          <DiscoverPage />
        </div>
      </main>
    </div>
  );
};

export default App;
