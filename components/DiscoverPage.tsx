
import React from 'react';
import type { Game } from '../types';
import GameCard from './GameCard';

const mockGames: Game[] = [
  { id: 1, name: 'Adopt Me!', creator: 'DreamCraft', imageUrl: 'https://picsum.photos/seed/1/400/225', playerCount: 350123, likes: 95 },
  { id: 2, name: 'Brookhaven RP', creator: 'Wolfpaq', imageUrl: 'https://picsum.photos/seed/2/400/225', playerCount: 480567, likes: 92 },
  { id: 3, name: 'Tower of Hell', creator: 'YXCeptional Studios', imageUrl: 'https://picsum.photos/seed/3/400/225', playerCount: 120456, likes: 88 },
  { id: 4, name: 'MeepCity', creator: 'alexnewtron', imageUrl: 'https://picsum.photos/seed/4/400/225', playerCount: 80789, likes: 85 },
  { id: 5, name: 'Piggy', creator: 'MiniToon', imageUrl: 'https://picsum.photos/seed/5/400/225', playerCount: 65432, likes: 96 },
  { id: 6, name: 'Blox Fruits', creator: 'gamer robot Inc.', imageUrl: 'https://picsum.photos/seed/6/400/225', playerCount: 512345, likes: 97 },
  { id: 7, name: 'Royale High', creator: 'callmehbob', imageUrl: 'https://picsum.photos/seed/7/400/225', playerCount: 95123, likes: 91 },
  { id: 8, name: 'Pet Simulator X', creator: 'BIG Games Pets', imageUrl: 'https://picsum.photos/seed/8/400/225', playerCount: 210987, likes: 94 },
  { id: 9, name: 'Natural Disaster Survival', creator: 'Stickmasterluke', imageUrl: 'https://picsum.photos/seed/9/400/225', playerCount: 54321, likes: 93 },
  { id: 10, name: 'Jailbreak', creator: 'Badimo', imageUrl: 'https://picsum.photos/seed/10/400/225', playerCount: 150678, likes: 90 },
  { id: 11, name: 'Work at a Pizza Place', creator: 'Dued1', imageUrl: 'https://picsum.photos/seed/11/400/225', playerCount: 75432, likes: 89 },
  { id: 12, name: 'Murder Mystery 2', creator: 'Nikilis', imageUrl: 'https://picsum.photos/seed/12/400/225', playerCount: 180456, likes: 92 },
];

const DiscoverPage: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-white">Recommended For You</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
        {mockGames.map(game => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default DiscoverPage;
