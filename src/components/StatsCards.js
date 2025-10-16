import React from 'react';

const StatsCards = () => {
  const stats = [
    { 
      name: 'Workout', 
      value: '4 hrs', 
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/></svg>,
      bg: 'bg-cyan-400',
      textColor: 'text-white'
    },
    { 
      name: 'Calories', 
      value: '1800 kcl', 
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>,
      bg: 'bg-orange-500',
      textColor: 'text-white'
    },
    { 
      name: 'Steps', 
      value: '2200 steps', 
      icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/></svg>,
      bg: 'bg-purple-500',
      textColor: 'text-white'
    }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      {stats.map((stat, index) => (
        <div key={index} className={`flex-1 h-42 ${stat.bg} rounded-xl p-4 ${stat.textColor} transform hover:scale-105 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl`}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              {stat.icon}
            </div>
            <div>
              <div className="text-lg font-bold">{stat.name}</div>
              <div className="text-sm opacity-90 font-semibold">{stat.value}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;