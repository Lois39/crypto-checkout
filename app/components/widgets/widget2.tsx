'use client';

import { Button } from '../ui/button';
import { ChevronDown, ArrowLeft } from '../ui/icons';

export const Widget2 = () => {
  return (
    <div className="bg-white rounded-[30px] p-4 w-[350px] h-[500px] md:w-[300px] md:h-auto lg:w-[480px] lg:h-[600px] border border-gray-200 opacity-100 shadow-2xl flex flex-col">
     
      <div className="relative flex items-center justify-center mb-4 sm:mb-6">
        <button className="absolute left-0 p-1 hover:bg-gray-50 rounded-full transition-all duration-200 hover:scale-110">
          <ArrowLeft />
        </button>
        <h2 className="text-brand-teal text-lg sm:text-xl font-bold">Recipient details</h2>
      </div>

      <div className="flex-1 space-y-2">
        
        <div>
          <label className="text-brand-teal font-bold text-xs sm:text-sm mb-2 block">Bank</label>
          <button
            className="w-full flex justify-between items-center border border-gray-200 rounded-[20px] px-4 sm:px-5 py-3 sm:py-4 bg-white hover:border-brand-teal hover:shadow-md transition-all duration-200 group"
          >
            <span className="text-brand-teal font-medium text-sm sm:text-base">Select an option</span>
            <div className="text-brand-teal transition-transform duration-200 group-hover:translate-y-0.5 group-hover:rotate-180">
              <ChevronDown />
            </div>
          </button>
        </div>

        <div>
          <label className="text-brand-teal font-bold text-xs sm:text-sm mb-2 block">Account number</label>
          <input
            type="text"
            placeholder="Enter your account number"
            className="w-full border border-gray-200 rounded-[20px] px-4 sm:px-5 py-3 sm:py-4 text-gray-900 placeholder-gray-400 outline-none focus:border-brand-teal focus:shadow-md transition-all duration-200 hover:border-gray-300 text-sm sm:text-base"
          />
        </div>

        <div>
          <label className="text-brand-teal font-bold text-xs sm:text-sm mb-2 block">Account name</label>
          <div className="w-full bg-[#F3F4F6] rounded-[20px] px-4 sm:px-5 py-3 sm:py-4">
             <span className="text-brand-teal font-medium uppercase tracking-wide text-sm sm:text-base">
               ODUTUGA GBEKE
             </span>
          </div>
        </div>

      </div>

      <div>
        <Button fullWidth variant="primary">Next</Button>
      </div>

    </div>
  );
};