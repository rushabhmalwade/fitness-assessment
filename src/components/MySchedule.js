import React from 'react';

const MySchedule = () => {
  const scheduleItems = [
    { day: 'Monday', activity: 'Stretch', time: 'At 08:00', badge: '20 Sets', image: '/images/yoga-1.png' },
    { day: 'Tuesday', activity: 'Back Stretch', time: 'At 08:00', badge: '10 Round', image: '/images/yoga-2.png' },
    { day: 'Wednesday', activity: 'Yoga', time: 'At 08:00', badge: '20 min', image: '/images/yoga-3.png' }
  ];

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold" style={{color: '#475569'}}>My Schedule</h3>
        <span className="text-orange-500 text-sm cursor-pointer font-semibold">View All →</span>
      </div>
      
      <div className="flex flex-col gap-4">
        {scheduleItems.map((item, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
            <span className="text-sm text-gray-500 font-medium">{item.day}</span>
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.activity}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="w-full h-full bg-orange-100 rounded-lg flex items-center justify-center" style={{display: 'none'}}>
                    <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold" style={{color: '#475569'}}>{item.activity}</div>
                  <div className="text-xs text-gray-500 font-medium">{item.time}</div>
                </div>
              </div>
              <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold">
                {item.badge}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MySchedule;