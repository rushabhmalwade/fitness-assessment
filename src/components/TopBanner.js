import React from 'react';

const TopBanner = () => {
  return (
    <div className="h-40 rounded-xl relative overflow-hidden shadow-lg">
      <img 
        src="/images/fitness-banner.jpg" 
        alt="Fitness Banner" 
        className="absolute right-0 top-0 h-full w-1/2 object-cover object-left"
      />
      <div className="h-40 rounded-xl absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300/20 flex items-center p-4 lg:p-8">
        <div className="text-white max-w-md">
          <h2 className="text-xl lg:text-2xl font-bold mb-2 leading-tight">
            Track Your Daily Activities
          </h2>
          <p className="text-sm opacity-90 font-medium leading-relaxed">
            Monitor your fitness journey with detailed insights and progress tracking
          </p>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;