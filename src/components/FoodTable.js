import React from 'react';

const FoodTable = () => {
  const headers = ['Food', 'Meal', 'Calories', 'Priorities', 'Carbs'];
  const data = [
    {
      food: 'Burrito',
      meal: 'Pizza Burger',
      calories: 'Receiving',
      priorities: '01:00 AM',
      carbs: '20 gm',
      icon: '🌯'
    },
    {
      food: 'Burger',
      meal: 'Pizza Burger',
      calories: 'Receiving',
      priorities: '01:00 AM',
      carbs: '20 gm',
      icon: '🍔'
    }
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="hidden lg:flex gap-4">
        {headers.map((header, index) => (
          <div key={index} className="flex-1 text-sm font-semibold" style={{color: '#475569'}}>
            {header}
          </div>
        ))}
      </div>
      
      <div className="flex flex-col gap-4">
        {data.map((row, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-100 p-4 hover:shadow-md transition-all duration-200 cursor-pointer">
            <div className="lg:hidden grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                  <span className="text-lg">{row.icon}</span>
                </div>
                <span className="font-semibold" style={{color: '#475569'}}>{row.food}</span>
              </div>
              <div><span className="text-gray-500 font-medium">Meal:</span> <span className="font-medium" style={{color: '#475569'}}>{row.meal}</span></div>
              <div><span className="text-gray-500 font-medium">Calories:</span> <span className="font-medium" style={{color: '#475569'}}>{row.calories}</span></div>
              <div><span className="text-gray-500 font-medium">Time:</span> <span className="font-medium" style={{color: '#475569'}}>{row.priorities}</span></div>
              <div className="col-span-2"><span className="text-gray-500 font-medium">Carbs:</span> <span className="font-medium" style={{color: '#475569'}}>{row.carbs}</span></div>
            </div>
            <div className="hidden lg:flex gap-4 items-center">
              <div className="flex-1 flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                  <span className="text-lg">{row.icon}</span>
                </div>
                <span className="text-sm font-semibold" style={{color: '#475569'}}>{row.food}</span>
              </div>
              <div className="flex-1 flex items-center">
                <span className="text-sm font-medium" style={{color: '#475569'}}>{row.meal}</span>
              </div>
              <div className="flex-1 flex items-center">
                <span className="text-sm font-medium" style={{color: '#475569'}}>{row.calories}</span>
              </div>
              <div className="flex-1 flex items-center">
                <span className="text-sm font-medium" style={{color: '#475569'}}>{row.priorities}</span>
              </div>
              <div className="flex-1 flex items-center">
                <span className="text-sm font-medium" style={{color: '#475569'}}>{row.carbs}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodTable;