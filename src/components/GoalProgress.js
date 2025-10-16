import React from 'react';

const GoalProgress = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [
    { workout: 60, calories: 50, steps: 70 },
    { workout: 40, calories: 30, steps: 45 },
    { workout: 70, calories: 65, steps: 55 },
    { workout: 65, calories: 70, steps: 50 },
    { workout: 30, calories: 60, steps: 65 },
    { workout: 55, calories: 55, steps: 70 },
    { workout: 50, calories: 60, steps: 65 }
  ];

  return (
    <div className="bg-white rounded-xl p-4 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold" style={{color: '#475569'}}>Goal Progress</h3>
        <select className="border border-gray-300 rounded px-3 py-1 text-sm font-medium bg-white" style={{color: '#475569'}}>
          <option>Weekly</option>
        </select>
      </div>
        
        <div className="h-48 flex items-end justify-between mb-4 overflow-x-auto relative">
          <div className="absolute left-0 bottom-4 h-32 flex flex-col-reverse justify-between text-xs text-gray-400 font-medium">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
          <div className="flex items-end justify-between w-full ml-8">
            {days.map((day, index) => (
              <div key={day} className="flex flex-col items-center gap-1 min-w-[40px]">
                <div className="flex gap-1 items-end h-32">
                  <div 
                    className="w-2 bg-cyan-400 rounded-t"
                    style={{ height: `${data[index].workout}%` }}
                  ></div>
                  <div 
                    className="w-2 bg-orange-500 rounded-t"
                    style={{ height: `${data[index].calories}%` }}
                  ></div>
                  <div 
                    className="w-2 bg-purple-500 rounded-t"
                    style={{ height: `${data[index].steps}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-500">{day}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 lg:gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
            <span className="font-medium" style={{color: '#475569'}}>Workout</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <span className="font-medium" style={{color: '#475569'}}>Calories</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="font-medium" style={{color: '#475569'}}>Steps</span>
          </div>
        </div>
    </div>
  );
};

export default GoalProgress;