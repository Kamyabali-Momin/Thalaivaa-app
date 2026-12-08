import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ChevronDown, Wallet, IndianRupee, Check } from 'lucide-react';
import clsx from 'clsx';
import { useLocationContext } from '../../context/LocationContext';
import { useFilters } from '../../context/FilterContext';
import { BottomSheet } from '../ui/BottomSheet';

export function LocationHeader() {
  const navigate = useNavigate();
  const { addresses, selectedAddress, setSelectedAddress } = useLocationContext();
  const { hostMode, setHostMode } = useFilters();
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between px-4 pt-3 pb-2 text-white">
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex items-start gap-1.5 min-w-0 text-left flex-1 pr-2"
        >
          <MapPin className="w-5 h-5 fill-white text-brand-hero shrink-0 mt-0.5" />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-[17px] font-extrabold leading-tight">
                {selectedAddress.label}
              </span>
              <ChevronDown className="w-4 h-4 stroke-[2.5]" />
            </div>
            <p className="text-[12px] text-white/85 truncate leading-tight mt-0.5">
              {selectedAddress.shortAddress}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setHostMode(!hostMode)}
            className={clsx(
              'flex items-center gap-1.5 rounded-full pl-1 pr-2.5 py-1 text-[10px] font-extrabold leading-[1.05] tracking-tight transition-colors',
              hostMode
                ? 'bg-amber-300 text-ink-900'
                : 'bg-white/95 text-ink-900',
            )}
          >
            <span className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center shrink-0">
              <IndianRupee className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span className="text-left">
              HOST
              <br />
              MODE
            </span>
          </button>

          <button
            type="button"
            aria-label="Thalaivaa Wallet"
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white"
          >
            <Wallet className="w-4 h-4" />
          </button>

          <button
            type="button"
            aria-label="Open profile"
            onClick={() => navigate('/profile')}
            className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F7E3B5] to-[#DFB66A] border-2 border-white text-[#8B621A] font-extrabold text-[15px] flex items-center justify-center shadow-sm"
          >
            K
          </button>
        </div>
      </div>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Select delivery location"
        showFloatingClose={false}
      >
        <div className="p-4 space-y-2.5 bg-white">
          {addresses.map((addr) => {
            const active = addr.id === selectedAddress.id;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => {
                  setSelectedAddress(addr);
                  setSheetOpen(false);
                }}
                className={clsx(
                  'w-full flex items-start justify-between p-3.5 rounded-xl border text-left transition-colors',
                  active ? 'border-brand bg-brand-light/40' : 'border-line hover:bg-surface-sunken',
                )}
              >
                <div className="pr-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand" />
                    <span className="font-bold text-[14px] text-ink-900">{addr.label}</span>
                  </div>
                  <p className="text-[12px] text-ink-500 mt-1">{addr.fullAddress}</p>
                </div>
                {active && <Check className="w-4 h-4 text-brand shrink-0 mt-1" />}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </>
  );
}
