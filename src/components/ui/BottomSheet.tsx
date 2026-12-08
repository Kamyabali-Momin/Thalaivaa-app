import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showFloatingClose?: boolean;
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
  showFloatingClose = true,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-center items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative w-full max-w-[430px] max-h-[85vh] bg-surface-muted rounded-t-sheet shadow-float flex flex-col z-10"
          >
            {showFloatingClose && (
              <button
                type="button"
                aria-label="Close sheet"
                onClick={onClose}
                className="absolute -top-12 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-ink-900/80 text-white flex items-center justify-center shadow-float"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            {title && (
              <div className="px-4 py-3.5 bg-white rounded-t-sheet border-b border-line flex items-center justify-between">
                <h2 className="text-[16px] font-bold text-ink-900">{title}</h2>
                {!showFloatingClose && (
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={onClose}
                    className="p-1.5 rounded-full hover:bg-surface-sunken"
                  >
                    <X className="w-5 h-5 text-ink-700" />
                  </button>
                )}
              </div>
            )}

            <div className="overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
