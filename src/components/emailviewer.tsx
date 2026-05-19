import React, { useState } from 'react';
import { Shield, AlertTriangle, ExternalLink, User, Calendar, Mail } from 'lucide-react';
import { Email } from '../types';

interface EmailViewerProps {
  email: Email;
  onAnswer: (answer: 'phishing' | 'safe') => void;
  feedback: {
    show: boolean;
    message: string;
    type: 'correct' | 'incorrect';
  };
}

const EmailViewer: React.FC<EmailViewerProps> = ({ email, onAnswer, feedback }) => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const renderEmailContent = () => {
    let content = email.content;
    
    // Replace links with clickable elements
    if (email.links) {
      email.links.forEach((link) => {
        content = content.replace(
          link.text,
          `<a href="#" class="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 underline font-medium" onclick="event.preventDefault(); return false;" onmouseover="showLinkPreview('${link.url}')" onmouseout="hideLinkPreview()">${link.text} <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>`
        );
      });
    }
    
    return content;
  };

  const handleLinkHover = (url: string | null) => {
    setHoveredLink(url);
  };

  // Add these functions to window for inline event handlers
  React.useEffect(() => {
    (window as any).showLinkPreview = (url: string) => setHoveredLink(url);
    (window as any).hideLinkPreview = () => setHoveredLink(null);
    
    return () => {
      delete (window as any).showLinkPreview;
      delete (window as any).hideLinkPreview;
    };
  }, []);
  return (
    <div className="flex-1 bg-white flex flex-col">
      {/* Email Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{email.subject}</h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span className="font-medium">{email.senderName}</span>
                <span className="text-gray-400">({email.senderEmail})</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{email.timestamp}</span>
              </div>
            </div>
          </div>
        </div>
        
        {feedback.show && (
          <div className={`p-4 rounded-lg mb-4 ${
            feedback.type === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <p className={`font-medium ${
              feedback.type === 'correct' ? 'text-green-800' : 'text-red-800'
            }`}>
              {feedback.message}
            </p>
          </div>
        )}
      </div>

      {/* Email Content */}
      <div className="flex-1 p-6 overflow-y-auto flex flex-col">
        <div className="prose max-w-none">
          <div 
            className="text-gray-800 leading-relaxed whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: renderEmailContent() }}
          />
          
          {/* URL Preview - shows when hovering over any link */}
          {hoveredLink && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-700 mb-1 font-semibold">⚠️ Link destination:</p>
              <p className="text-sm font-mono text-gray-800 break-all bg-white p-2 rounded border">{hoveredLink}</p>
              <p className="text-xs text-yellow-600 mt-1">Always check if the URL matches the expected domain!</p>
            </div>
          )}
        </div>
        
        {/* Action Buttons - positioned right after email content */}
        {!feedback.show && (
          <div className="mt-8 p-6 border-t border-gray-200 bg-gray-50 rounded-lg">
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => onAnswer('phishing')}
                className="flex items-center space-x-2 bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors transform hover:scale-105"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>This is Phishing</span>
              </button>
              
              <button
                onClick={() => onAnswer('safe')}
                className="flex items-center space-x-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors transform hover:scale-105"
              >
                <Shield className="w-5 h-5" />
                <span>This is Safe</span>
              </button>
            </div>
            
            <p className="text-center text-sm text-gray-600 mt-4">
              Carefully examine the sender, subject, content, and any links before making your decision.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailViewer;