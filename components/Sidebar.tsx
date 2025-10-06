
import React from 'react';
import { 
    RobloxLogoIcon, 
    HomeIcon, 
    CompassIcon, 
    AvatarIcon, 
    PlusCircleIcon, 
    RobuxIcon 
} from '../constants';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive }) => {
  return (
    <li className="mb-2">
      <a href="#" className={`flex items-center p-3 rounded-lg transition-colors duration-200 ${isActive ? 'bg-blue-600' : 'hover:bg-gray-700'}`}>
        <div className="w-6 h-6 mr-4 text-gray-300">{icon}</div>
        <span className="text-white font-semibold">{label}</span>
      </a>
    </li>
  );
};

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-800 h-full flex flex-col p-4 border-r border-gray-700">
      <div className="flex items-center mb-10 text-white">
        <RobloxLogoIcon className="w-8 h-8 mr-3" />
        <span className="text-2xl font-bold tracking-wider">ROBLOX</span>
      </div>
      
      <nav className="flex-1">
        <ul>
          <NavItem icon={<HomeIcon className="w-full h-full" />} label="Home" />
          <NavItem icon={<CompassIcon className="w-full h-full" />} label="Discover" isActive={true} />
          <NavItem icon={<AvatarIcon className="w-full h-full" />} label="Avatar" />
          <NavItem icon={<PlusCircleIcon className="w-full h-full" />} label="Create" />
        </ul>
      </nav>

      <div className="mt-auto">
         <a href="#" className="flex items-center p-3 rounded-lg transition-colors duration-200 hover:bg-gray-700">
            <RobuxIcon className="w-6 h-6 mr-4 text-yellow-400" />
            <span className="text-white font-semibold">Robux</span>
         </a>
      </div>
    </aside>
  );
};

export default Sidebar;
