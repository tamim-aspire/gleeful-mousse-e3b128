import React, { useState, useEffect } from 'react';
import { Mail, Clock, Trophy, Shield, AlertTriangle } from 'lucide-react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import EmailList from './components/EmailList';
import EmailViewer from './components/EmailViewer';
import GameOverModal from './components/GameOverModal';
import { Email, GameStats } from './types';
import { emails } from './data/emails';

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
  const [score, setScore] = useState(0);
  const [currentEmail, setCurrentEmail] = useState<Email | null>(null);
  const [emailList, setEmailList] = useState<Email[]>(emails);
  const [gameStats, setGameStats] = useState<GameStats>({
    totalReviewed: 0,
    correctPhishing: 0,
    correctSafe: 0,
    incorrectAnswers: 0
  });
  const [feedback, setFeedback] = useState<{
    show: boolean;
    message: string;
    type: 'correct' | 'incorrect';
  }>({ show: false, message: '', type: 'correct' });
  const [gameOver, setGameOver] = useState(false);

  // Timer logic
  useEffect(() => {
    if (gameStarted && timeLeft > 0 && !gameOver) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStarted) {
      setGameOver(true);
    }
  }, [gameStarted, timeLeft, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTimeLeft(180);
    setEmailList(emails);
    setCurrentEmail(emails[0]);
    setGameStats({
      totalReviewed: 0,
      correctPhishing: 0,
      correctSafe: 0,
      incorrectAnswers: 0
    });
    setGameOver(false);
  };

  const handleEmailSelection = (email: Email) => {
    setCurrentEmail(email);
  };

  const handleAnswer = (userAnswer: 'phishing' | 'safe') => {
    if (!currentEmail) return;

    const isCorrect = 
      (userAnswer === 'phishing' && currentEmail.isPhishing) ||
      (userAnswer === 'safe' && !currentEmail.isPhishing);

    let feedbackMessage = '';
    if (isCorrect) {
      setScore(score + 10);
      feedbackMessage = currentEmail.isPhishing 
        ? '✅ Correct! This was indeed a phishing email.' 
        : '✅ Correct! This email was legitimate.';
    } else {
      feedbackMessage = currentEmail.isPhishing 
        ? '❌ Incorrect! This was actually a phishing email.' 
        : '❌ Incorrect! This email was actually legitimate.';
    }

    // Update stats
    const newStats = { ...gameStats };
    newStats.totalReviewed++;
    if (isCorrect) {
      if (currentEmail.isPhishing) {
        newStats.correctPhishing++;
      } else {
        newStats.correctSafe++;
      }
    } else {
      newStats.incorrectAnswers++;
    }
    setGameStats(newStats);

    // Show feedback
    setFeedback({
      show: true,
      message: feedbackMessage,
      type: isCorrect ? 'correct' : 'incorrect'
    });

    // Remove email from list and move to next
    const updatedEmails = emailList.filter(email => email.id !== currentEmail.id);
    setEmailList(updatedEmails);
    
    setTimeout(() => {
      setFeedback({ show: false, message: '', type: 'correct' });
      if (updatedEmails.length > 0) {
        setCurrentEmail(updatedEmails[0]);
      } else {
        setGameOver(true);
      }
    }, 2000);
  };

  const restartGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setCurrentEmail(null);
    setFeedback({ show: false, message: '', type: 'correct' });
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl text-center">
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Phishing Detection Game</h1>
            <p className="text-lg text-gray-600 mb-8">
              Test your ability to identify phishing emails and protect yourself from cyber threats.
              You have 3 minutes to review as many emails as possible!
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <Clock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">3 Minutes</h3>
              <p className="text-sm text-gray-600">Race against time to identify threats</p>
            </div>
            <div className="bg-green-50 rounded-lg p-6">
              <Mail className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">15 Emails</h3>
              <p className="text-sm text-gray-600">Mix of legitimate and phishing emails</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-6">
              <Trophy className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Score Points</h3>
              <p className="text-sm text-gray-600">10 points for each correct identification</p>
            </div>
          </div>

          <button
            onClick={startGame}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Start Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar score={score} timeLeft={timeLeft} />
      
      <div className="flex-1 flex">
        <Sidebar />
        
        <div className="flex-1 flex">
          <EmailList 
            emails={emailList}
            currentEmail={currentEmail}
            onEmailSelect={handleEmailSelection}
          />
          
          <div className="flex-1 flex flex-col">
            {currentEmail && (
              <EmailViewer
                email={currentEmail}
                onAnswer={handleAnswer}
                feedback={feedback}
              />
            )}
          </div>
        </div>
      </div>

      {gameOver && (
        <GameOverModal
          score={score}
          stats={gameStats}
          onRestart={restartGame}
        />
      )}
    </div>
  );
}

export default App;