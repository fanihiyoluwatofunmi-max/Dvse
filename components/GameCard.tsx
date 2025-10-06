
import React from 'react';
import type { Game } from '../types';
import { ThumbsUpIcon, UserGroupIcon } from '../constants';

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden cursor-pointer group transform hover:-translate-y-1 transition-transform duration-200">
      <div className="aspect-w-16 aspect-h-9">
        <img 
          src={game.imageUrl} 
          alt={game.name} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="text-white font-bold text-lg truncate">{game.name}</h3>
        <p className="text-gray-400 text-sm mt-1 truncate">by {game.creator}</p>
        <div className="flex items-center text-gray-400 text-sm mt-3 space-x-4">
          <div className="flex items-center">
            <ThumbsUpIcon className="w-4 h-4 mr-1.5" />
            <span>{game.likes}%</span>
          </div>
          <div className="flex items-center">
            <UserGroupIcon className="w-4 h-4 mr-1.5" />
            <span>{game.playerCount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
