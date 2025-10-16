import React from 'react';

const UpgradeOffer = () => {
  return (
    <div className="w-[318px] h-48 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white relative overflow-hidden">
      <div className="relative z-10 max-w-[200px]">
        <h3 className="text-base font-bold mb-2">50% off on Premium Membership</h3>
        <p className="text-xs text-purple-100 mb-3 font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors">
          Upgrade
        </button>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32">
        <img 
          src="/images/fitness-offer.png" 
          alt="Fitness Offer" 
          className="w-full h-full object-contain opacity-90"
        />
      </div>
    </div>
  );
};

export default UpgradeOffer;