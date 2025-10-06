
import React from 'react';
import { SearchIcon, BellIcon, CogIcon, RobuxIcon } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-900 border-b border-gray-800">
      {/* Search Bar */}
      <div className="flex-1 max-w-lg">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </span>
          <input
            type="text"
            placeholder="Search"
            className="w-full py-2 pl-10 pr-4 bg-gray-800 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* User Section */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
            <RobuxIcon className="w-6 h-6 text-yellow-400" />
            <span className="font-bold text-lg">1,234</span>
        </div>
        <button className="text-gray-400 hover:text-white">
          <BellIcon className="w-6 h-6" />
        </button>
        <button className="text-gray-400 hover:text-white">
          <CogIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center space-x-2">
          <img
            src="https://picsum.photos/40"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
          <span className="font-semibold text-white">Player1</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
