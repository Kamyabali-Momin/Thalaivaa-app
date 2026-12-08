import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Plus, CreditCard, Wallet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export function PaymentScreen() {
  const navigate = useNavigate();
  const { totalToPay, dispatch } = useCart();

  const selectMethod = (method: string) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', method });
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-surface-muted">
      <header className="bg-white px-4 py-3.5 border-b border-line flex items-center gap-3 sticky top-0 z-10">
        <button
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-full border border-line flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-ink-900" />
        </button>
        <h1 className="text-[16px] font-bold text-ink-900 tabular-nums">
          Bill total: {formatINR(totalToPay)}
        </h1>
      </header>

      <div className="p-4 space-y-5">
        <section>
          <h2 className="text-section uppercase text-ink-500 mb-2">RECOMMENDED</h2>
          <div className="bg-white rounded-2xl divide-y divide-line/60 border border-line/60 overflow-hidden">
            {['Google Pay UPI', 'CRED UPI'].map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => selectMethod(method)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-surface-sunken"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-[11px] font-extrabold text-ink-900">
                    UPI
                  </span>
                  <span className="text-[14px] font-semibold text-ink-900">{method}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-ink-500" />
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-section uppercase text-ink-500 mb-2">CARDS</h2>
          <div className="bg-white rounded-2xl divide-y divide-line/60 border border-line/60 overflow-hidden">
            {[
              { label: 'Add credit or debit cards', value: 'Credit / Debit Card' },
              { label: 'Add Pluxee', value: 'Pluxee Card' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => selectMethod(item.value)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-surface-sunken"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-ink-700">
                    <CreditCard className="w-4 h-4" />
                  </span>
                  <span className="text-[14px] font-semibold text-ink-900">{item.label}</span>
                </div>
                <Plus className="w-4 h-4 text-brand" />
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-section uppercase text-ink-500 mb-2">PAY BY ANY UPI APP</h2>
          <button
            type="button"
            onClick={() => selectMethod('UPI ID')}
            className="w-full bg-white rounded-2xl border border-line/60 px-4 py-3.5 flex items-center justify-between text-left hover:bg-surface-sunken"
          >
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-[10px] font-black text-ink-700">
                UPI▸
              </span>
              <span className="text-[14px] font-semibold text-ink-900">Add new UPI ID</span>
            </div>
            <Plus className="w-4 h-4 text-brand" />
          </button>
        </section>

        <section>
          <h2 className="text-section uppercase text-ink-500 mb-2">WALLETS &amp; PAY LATER</h2>
          <div className="bg-white rounded-2xl divide-y divide-line/60 border border-line/60 overflow-hidden">
            {['Amazon Pay Balance', 'Mobikwik', 'Pay on delivery'].map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => selectMethod(method)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-surface-sunken"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-ink-500">
                    <Wallet className="w-4 h-4" />
                  </span>
                  <span className="text-[14px] font-semibold text-ink-900">{method}</span>
                </div>
                <Plus className="w-4 h-4 text-brand" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
