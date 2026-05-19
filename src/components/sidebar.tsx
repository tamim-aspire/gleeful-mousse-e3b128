import React from 'react';
import { Inbox, Trash2, FileText, Send, Mail } from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: Inbox, label: 'Inbox', active: true, disabled: false },
    { icon: Trash2, label: 'Junk Email', active: false, disabled: true },
    { icon: FileText, label: 'Drafts', active: false, disabled: true },
    { icon: Send, label: 'Sent Items', active: false, disabled: true },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4">
      <div className="mb-6">
        <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
          <Mail className="w-4 h-4" />
          <span>New Email</span>
        </button>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className={`flex items-center space-x-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                item.active 
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' 
                  : item.disabled 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.label === 'Inbox' && (
                <span className="ml-auto bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">
                  15
                </span>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;