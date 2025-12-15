'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/button';
import { TradeInput } from '../ui/input';
import { SelectRow } from '../ui/select-row';
import {
  EthIcon, NgnIcon, TonIcon,
  MetaMaskIcon, RainbowIcon, WalletConnectIcon, WalletIcon,
  CeloIcon, BnbIcon
} from '../ui/icons';

interface CurrencyOption {
  name: string;
  symbol: string;
  Icon: React.ReactNode;
}

interface WalletOption {
  name: string;
  Icon: React.ReactNode;
}

export const Widget1 = () => {
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isWalletDropdownOpen, setIsWalletDropdownOpen] = useState(false);

  const [selectedCurrency] = useState<CurrencyOption>({
    name: 'ETH',
    symbol: 'ETH',
    Icon: <EthIcon />
  });
  const [selectedPayFrom, setSelectedPayFrom] = useState<WalletOption | null>(null);

  return (
    <div className="bg-white rounded-4xl p-4 sm:p-6 lg:p-12 w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-130 lg:h-170 shadow-none sm:shadow-2xl border border-gray-100 relative flex flex-col">
      
      <div className="flex justify-center mb-4 sm:mb-6 lg:mb-8">
        <div className="bg-[#F3F4F6] p-1 rounded-full flex overflow-x-auto">
          <Button variant="tab-active" className="whitespace-nowrap text-xs sm:text-sm">Crypto to cash</Button>
          <Button variant="tab-inactive" className="whitespace-nowrap text-xs sm:text-sm">Cash to crypto</Button>
          <Button variant="tab-inactive" className="whitespace-nowrap text-xs sm:text-sm">Crypto to fiat loan</Button>
        </div>
      </div>

      <div className="space-y-4 mb-8 relative z-20">
        
        <div className="relative">
          <TradeInput
            label="You pay"
            value="1.00"
            currencyName={selectedCurrency.symbol}
            Icon={selectedCurrency.Icon}
            onCurrencyClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
          />
          
          <AnimatePresence>
            {isCurrencyDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-21.25 right-0 w-48 sm:w-55 bg-white rounded-2xl shadow-dropdown border border-gray-100 p-2 z-50"
              >
                <div className="mb-2 px-1 pt-1">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full px-3 py-2 text-sm bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-brand-teal outline-none transition-colors"
                  />
                </div>
                <div className="space-y-1">
                  <motion.div
                    className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <CeloIcon />
                    <span className="text-sm font-semibold text-brand-teal">USDT - CELO</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <TonIcon />
                    <span className="text-sm font-semibold text-brand-teal">USDT - TON</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => setIsCurrencyDropdownOpen(false)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                     <BnbIcon />
                    <span className="text-sm font-semibold text-brand-teal">USDT - BNB</span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
          
        <TradeInput
          label="You receive"
          value="1.00"
          currencyName="NGN"
          Icon={<NgnIcon />}
          readOnly
        />
      </div>

      <div className="space-y-4 mb-8 relative z-10">
        
        <div className="relative">
          <SelectRow 
            label="Pay from" 
            placeholder={selectedPayFrom?.name || "Select an option"}
            onClick={() => setIsWalletDropdownOpen(!isWalletDropdownOpen)}
          />
          
          <AnimatePresence>
            {isWalletDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-20 left-0 w-full bg-white rounded-2xl shadow-dropdown border border-gray-100 p-2 z-40"
              >
                <div className="space-y-1">
                  <motion.div
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => { setSelectedPayFrom({ name: 'Metamask', Icon: <MetaMaskIcon/> }); setIsWalletDropdownOpen(false); }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                     <MetaMaskIcon />
                     <span className="text-sm font-semibold text-brand-teal">Metamask</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => { setSelectedPayFrom({ name: 'Rainbow', Icon: <RainbowIcon/> }); setIsWalletDropdownOpen(false); }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                     <RainbowIcon />
                     <span className="text-sm font-semibold text-brand-teal">Rainbow</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => { setSelectedPayFrom({ name: 'WalletConnect', Icon: <WalletConnectIcon/> }); setIsWalletDropdownOpen(false); }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                     <WalletConnectIcon />
                     <span className="text-sm font-semibold text-brand-teal">WalletConnect</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                    onClick={() => { setSelectedPayFrom({ name: 'Other Crypto Wallets', Icon: <WalletIcon/> }); setIsWalletDropdownOpen(false); }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                     <WalletIcon />
                     <span className="text-sm font-semibold text-brand-teal">Other Crypto Wallets</span>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <SelectRow
          label="Pay to"
          placeholder="Select an option"
        />
      </div>

      <div className="-mt-4">
        <Button fullWidth variant="primary">Convert now</Button>
      </div>
    </div>
  );
};