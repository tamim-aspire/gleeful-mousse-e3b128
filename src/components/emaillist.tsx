import React from 'react';
import { Mail, AlertTriangle } from 'lucide-react';
import { Email } from '../types';

interface EmailListProps {
  emails: Email[];
  currentEmail: Email | null;
  onEmailSelect: (email: Email) => void;
}

const EmailList: React.FC<EmailListProps> = ({ emails, currentEmail, onEmailSelect }) => {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Inbox</h2>
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
            {emails.length}
          </span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {emails.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No more emails to review!</p>
          </div>
        ) : (
          emails.map((email) => (
            <div
              key={email.id}
              onClick={() => onEmailSelect(email)}
              className={`m-3 p-4 bg-white rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 transform hover:-translate-y-0.5 ${
                currentEmail?.id === email.id ? 'shadow-md border-blue-500 bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {email.senderName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {email.senderEmail}
                  </p>
                </div>
                <div className="flex items-center space-x-2 ml-2">
                  {email.isPhishing && (
                    <AlertTriangle className="w-4 h-4 text-red-500 opacity-0" />
                  )}
                  <span className="text-xs text-gray-400">
                    {email.timestamp}
                  </span>
                </div>
              </div>
              
              <h3 className="text-sm font-medium text-gray-800 mb-1 line-clamp-1">
                {email.subject}
              </h3>
              
              <p className="text-xs text-gray-600 line-clamp-2">
                {email.content.substring(0, 100)}...
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EmailList;