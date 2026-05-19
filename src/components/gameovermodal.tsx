import React from 'react';
import { Trophy, Target, Shield, AlertTriangle, RotateCcw } from 'lucide-react';
import { GameStats } from '../types';

interface GameOverModalProps {
  score: number;
  stats: GameStats;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ score, stats, onRestart }) => {
  const accuracy = stats.totalReviewed > 0 
    ? Math.round(((stats.correctPhishing + stats.correctSafe) / stats.totalReviewed) * 100)
    : 0;

  const getPerformanceMessage = () => {
    if (accuracy >= 90) return { message: "Excellent! You're a phishing detection expert!", color: "text-green-600" };
    if (accuracy >= 75) return { message: "Great job! You have good security awareness.", color: "text-blue-600" };
    if (accuracy >= 60) return { message: "Not bad! Keep practicing to improve your skills.", color: "text-yellow-600" };
    return { message: "Keep learning! Cybersecurity skills take time to develop.", color: "text-red-600" };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Game Over!</h2>
          <p className={`text-lg font-medium ${performance.color}`}>{performance.message}</p>
        </div>

        {/* Score Display */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{score}</div>
            <div className="text-lg text-gray-600">Total Score</div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <Target className="w-6 h-6 text-gray-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{stats.totalReviewed}</div>
            <div className="text-sm text-gray-600">Emails Reviewed</div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-700">{stats.correctPhishing}</div>
            <div className="text-sm text-gray-600">Phishing Caught</div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <Shield className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-700">{stats.correctSafe}</div>
            <div className="text-sm text-gray-600">Safe Identified</div>
          </div>
          
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <AlertTriangle className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-700">{stats.incorrectAnswers}</div>
            <div className="text-sm text-gray-600">Mistakes</div>
          </div>
        </div>

        {/* Accuracy */}
        <div className="bg-gray-50 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Accuracy</span>
            <span className="text-sm font-bold text-gray-900">{accuracy}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-1000 ${
                accuracy >= 75 ? 'bg-green-500' : accuracy >= 50 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${accuracy}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={onRestart}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Play Again</span>
          </button>
        </div>

        {/* Tips */}
        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-semibold text-yellow-800 mb-2">💡 Security Tips:</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Always verify sender email addresses carefully</li>
            <li>• Hover over links to see their true destination</li>
            <li>• Be suspicious of urgent requests for personal information</li>
            <li>• Look for spelling and grammar mistakes in professional emails</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GameOverModal;