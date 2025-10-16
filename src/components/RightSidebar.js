import React from 'react';
import MySchedule from './MySchedule';
import Goals from './Goals';
import UpgradeOffer from './UpgradeOffer';

const RightSidebar = () => {
  return (
    <div className="w-full lg:w-[318px] flex flex-col gap-6 p-4 lg:p-6 min-h-0">
      <MySchedule />
      <Goals />
      <div className="mt-auto">
        <UpgradeOffer />
      </div>
    </div>
  );
};

export default RightSidebar;