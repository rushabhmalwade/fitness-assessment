import React from 'react';
import AppLogo from './AppLogo';
import NavItems from './NavItems';
import HelpButton from './HelpButton';
import LogoutButton from './LogoutButton';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50 w-64 lg:w-60 
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 transition-transform duration-300 ease-in-out
        bg-white border-r border-gray-200 flex flex-col h-full
      `}>
        <div className="flex-1 flex flex-col p-4 lg:p-6 gap-4">
          <div className="flex justify-between items-center lg:block">
            <AppLogo />
            <button 
              onClick={onClose}
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          <NavItems />
        </div>
        <div className="p-4 lg:p-6 border-t border-gray-200 flex flex-col gap-4">
          <HelpButton />
          <LogoutButton />
        </div>
      </div>
    </>
  );
};

export default Sidebar;