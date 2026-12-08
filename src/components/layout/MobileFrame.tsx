import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

export interface MobileFrameProps {
  children: React.ReactNode;
  showStatusBar?: boolean;
}

export function MobileFrame({ children, showStatusBar = false }: MobileFrameProps) {
  return (
    <div className="min-h-screen w-full bg-[#EDEDED] flex justify-center">
      <div className="relative w-full max-w-[430px] min-h-screen bg-white overflow-x-hidden md:shadow-frame">
        {showStatusBar && (
          <div className="hidden md:flex items-center justify-between px-6 h-11 bg-transparent text-[13px] font-semibold select-none">
            <span>4:31</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <BatteryFull className="w-4 h-4" />
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
