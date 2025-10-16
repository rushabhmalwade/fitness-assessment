import React from 'react';

const LogoutButton = () => {
  return (
    <div className="w-full h-12 p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-100 rounded-lg" style={{color: '#475569'}}>
      <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24">
        <path d="M10.09 15.59L11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67l-2.58 2.59zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2z"/>
      </svg>
      <span className="text-sm font-medium">Logout</span>
    </div>
  );
};

export default LogoutButton;