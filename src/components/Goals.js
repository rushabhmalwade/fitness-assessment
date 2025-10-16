import React from 'react';

const Goals = () => {
  const goals = [
    { name: 'ABS & Stretch', date: 'Saturday, April 14 | 08:00 AM', badge: '30 Min/day' },
    { name: 'Push Up', date: 'Sunday, April 15 | 08:00 AM', badge: '50 Sets/day' }
  ];

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold" style={{color: '#475569'}}>Goals</h3>
        <span className="text-orange-500 text-sm cursor-pointer font-semibold">View All →</span>
      </div>
      
      <div className="flex flex-col gap-4">
        {goals.map((goal, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-sm" style={{color: '#475569'}}>{goal.name}</span>
              <span className="text-xs bg-orange-100 text-orange-600 px-3 py-1 rounded-full font-semibold">
                {goal.badge}
              </span>
            </div>
            <div className="text-xs text-gray-500 font-medium">{goal.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Goals;