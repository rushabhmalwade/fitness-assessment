import React from 'react';

const NavItems = () => {
  const navItems = [
    { name: 'Overview', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>, active: true },
    { name: 'Workout', icon: <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg> },
    { name: 'Diet Plan', icon: <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24"><path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/></svg> },
    { name: 'Goals', icon: <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> },
    { name: 'My Schedule', icon: <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg> },
    { name: 'Progress', icon: <svg className="w-5 h-5" fill="#475569" viewBox="0 0 24 24"><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"/></svg> }
  ];

  return (
    <div className="flex flex-col gap-2 mt-4">
      {navItems.map((item, index) => (
        <div 
          key={index}
          className={`w-full h-12 px-4 py-3 rounded-lg flex items-center gap-4 cursor-pointer ${
            item.active ? 'bg-orange-500 text-white' : 'hover:bg-gray-100'
          }`}
          style={!item.active ? {color: '#475569'} : {}}
        >
          {item.icon}
          <span className="text-sm font-medium">{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default NavItems;