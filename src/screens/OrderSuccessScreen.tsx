import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatINR } from '../utils/format';

interface OrderSuccessLocationState {
  restaurantName?: string;
  totalPaid?: number;
}

export function OrderSuccessScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as OrderSuccessLocationState | null) ?? {};

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="w-20 h-20 rounded-full bg-rating-high/15 text-rating-high flex items-center justify-center mb-5"
      >
        <CheckCircle2 className="w-12 h-12" />
      </motion.div>

      <h1 className="text-[22px] font-extrabold text-ink-900">Order placed!</h1>
      <p className="text-[14px] text-ink-500 mt-1.5">
        {state.restaurantName ?? 'The restaurant'} has received your order
        {state.totalPaid ? ` (${formatINR(state.totalPaid)})` : ''}.
      </p>

      <div className="mt-6 w-full max-w-[300px] rounded-2xl bg-surface-sunken border border-line p-4 flex items-center justify-center gap-2 text-[14px] font-semibold text-ink-900">
        <Clock className="w-4 h-4 text-rating-high" />
        <span>Arriving in 25–30 mins</span>
      </div>

      <button
        type="button"
        onClick={() => navigate('/')}
        className="mt-8 w-full max-w-[300px] py-3 rounded-btn bg-brand text-white text-[15px] font-bold shadow-sm active:scale-[0.98] transition-transform"
      >
        Back to Home
      </button>
    </div>
  );
}
