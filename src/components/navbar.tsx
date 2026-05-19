import React from 'react';
import { Clock, Trophy, Shield } from 'lucide-react';

interface NavbarProps {
  score: number;
  timeLeft: number;
}

const Navbar: React.FC<NavbarProps> = ({ score, timeLeft }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="w-8 h-8 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-800">Phishing Detection Game</h1>
        </div>
        
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            <span className="font-semibold text-gray-700">Score: {score}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className={`w-5 h-5 ${timeLeft < 30 ? 'text-red-600' : 'text-blue-600'}`} />
            <span className={`font-mono font-semibold ${timeLeft < 30 ? 'text-red-600' : 'text-gray-700'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;