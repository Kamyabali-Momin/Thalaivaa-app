import React, { createContext, useContext, useMemo, useState } from 'react';
import { SavedAddress } from '../types';

const defaultAddresses: SavedAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    shortAddress: 'Vesu, near SD Jain School, Surat...',
    fullAddress: 'Stalwart Insignia area, near SD Jain School, Vesu, Surat, Gujarat 395007',
  },
  {
    id: 'addr-2',
    label: 'Work',
    shortAddress: 'Parle Point, Shaheed Veer Bhagat Singh Brg...',
    fullAddress: 'Opposite Jani Farsan, Parle Point, Surat, Gujarat 395007',
  },
  {
    id: 'addr-3',
    label: 'Other',
    shortAddress: 'Ring Road, opp. Surat Textile Market...',
    fullAddress: 'Ring Road, opposite Surat Textile Market, Surat, Gujarat 395002',
  },
];

export interface LocationContextValue {
  addresses: SavedAddress[];
  selectedAddress: SavedAddress;
  setSelectedAddress: (address: SavedAddress) => void;
}

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [selectedAddress, setSelectedAddress] = useState<SavedAddress>(defaultAddresses[0]!);

  const value = useMemo<LocationContextValue>(
    () => ({
      addresses: defaultAddresses,
      selectedAddress,
      setSelectedAddress,
    }),
    [selectedAddress],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocationContext(): LocationContextValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocationContext must be used within LocationProvider');
  return ctx;
}
