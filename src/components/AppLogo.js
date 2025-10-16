import React from 'react';

const AppLogo = () => {
  return (
    <div className="w-full h-16 border-b border-gray-200 pt-2 pr-2 pb-6 pl-2 flex items-center gap-2">
      <div className="text-orange-500 font-extrabold text-lg flex items-center gap-2">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
        </svg>
        <span>Fitness</span>
      </div>
    </div>
  );
};

export default AppLogo;