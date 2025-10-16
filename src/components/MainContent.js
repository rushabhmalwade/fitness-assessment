import React from 'react';
import TopBanner from './TopBanner';
import StatsCards from './StatsCards';
import GoalProgress from './GoalProgress';
import FoodTable from './FoodTable';

const MainContent = () => {
  return (
    <div className="w-full lg:w-[786px] p-4 lg:p-6 flex flex-col gap-6">
      <TopBanner />
      <StatsCards />
      <GoalProgress />
      <FoodTable />
    </div>
  );
};

export default MainContent;