/*
 * Profile Screen Spec (refs: Image 26, 27, 28, 29, 30):
 * - Back arrow top-left
 * - Dark Gold card: K avatar, Kamyab, email, Edit profile >, Gold member | saved ₹50 >
 * - 2-col quick cards: Thalaivaa Wallet ₹0, Your coupons
 * - Eternal SBI Credit Card (NEW badge)
 * - Grouped list cards with red left bar on section titles:
 *   Your preferences, Food delivery, Feeding India, Dining & experiences,
 *   Gift cards & credits, Thalaivaa Catering, Memberships & rewards, More
 * - Footer: Thalaivaa logo + "Authentic Flavors, Warm Hospitality"
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronRight,
  Crown,
  Wallet,
  BadgePercent,
  CreditCard,
  Star,
  Palette,
  ShoppingBag,
  BookUser,
  Bookmark,
  HeartHandshake,
  TrainFront,
  MessageSquare,
  EyeOff,
  Store,
  FileText,
  Clock,
  Gift,
  Building2,
  Award,
  ThumbsUp,
  Info,
  AlertTriangle,
  Accessibility,
  Settings,
  Power,
} from 'lucide-react';
import clsx from 'clsx';
import { useFilters } from '../context/FilterContext';
import { VegIcon } from '../components/ui/VegIcon';

interface ProfileRowProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  badge?: string;
  onClick?: () => void;
  rightSlot?: React.ReactNode;
}

function ProfileRow({ icon, label, value, badge, onClick, rightSlot }: ProfileRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-surface-sunken transition-colors"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="text-ink-500 shrink-0">{icon}</span>
        <span className="text-[14px] font-medium text-ink-900 truncate">{label}</span>
      </div>
      {rightSlot ?? (
        <div className="flex items-center gap-2 shrink-0">
          {badge && (
            <span className="bg-brand text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded">
              {badge}
            </span>
          )}
          {value && <span className="text-[13px] text-ink-500">{value}</span>}
          <ChevronRight className="w-4 h-4 text-ink-400" />
        </div>
      )}
    </button>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl shadow-sm border border-line/50 overflow-hidden">
      <div className="px-4 pt-3.5 pb-1.5 flex items-center gap-2.5">
        <span className="w-[3px] h-4 rounded-full bg-brand" />
        <h2 className="text-[15px] font-extrabold text-ink-900">{title}</h2>
      </div>
      <div className="divide-y divide-line/60">{children}</div>
    </section>
  );
}

export function ProfileScreen() {
  const navigate = useNavigate();
  const { vegMode, setVegMode, hostMode, setHostMode } = useFilters();
  const [personalisedRatings, setPersonalisedRatings] = useState(false);

  return (
    <div className="min-h-screen bg-surface-muted pb-10">
      <div className="px-4 pt-3 pb-2">
        <button
          type="button"
          aria-label="Go back"
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-white border border-line shadow-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-ink-900" />
        </button>
      </div>

      <div className="px-4 space-y-3.5">
        {/* Dark Gold User Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#232326] to-[#171719] text-white overflow-hidden shadow-card">
          <div className="p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#F7E3B5] to-[#DFB66A] border-2 border-[#E4BA5A] text-[#8B621A] font-extrabold text-[26px] flex items-center justify-center shrink-0">
              K
            </div>
            <div className="min-w-0">
              <h1 className="text-[20px] font-extrabold leading-tight">Kamyab</h1>
              <p className="text-[13px] text-white/80 truncate mt-0.5">
                mominkamyabali429@gmail.com
              </p>
              <button
                type="button"
                className="text-[12px] font-semibold text-white/90 flex items-center gap-0.5 mt-1"
              >
                Edit profile <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="bg-black/35 px-4 py-2.5 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-gold-bright/20 text-gold-bright flex items-center justify-center">
                <Crown className="w-3.5 h-3.5" />
              </span>
              <span className="text-[14px] font-bold text-[#EED397]">Family Club member</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-bold text-[#EED397] border border-[#EED397]/60 rounded-full px-2.5 py-0.5 tabular-nums">
                saved ₹50
              </span>
              <ChevronRight className="w-4 h-4 text-[#EED397]" />
            </div>
          </div>
        </div>

        {/* Wallet & Coupons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50 flex items-center gap-3 text-left"
          >
            <span className="w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center text-ink-700 shrink-0">
              <Wallet className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink-900">Thalaivaa Wallet</p>
              <p className="text-[13px] font-bold text-rating-high tabular-nums">₹0</p>
            </div>
          </button>

          <button
            type="button"
            className="bg-white rounded-2xl p-3.5 shadow-sm border border-line/50 flex items-center gap-3 text-left"
          >
            <span className="w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center text-ink-700 shrink-0">
              <BadgePercent className="w-4 h-4" />
            </span>
            <p className="text-[13px] font-semibold text-ink-900">Your coupons</p>
          </button>
        </div>

        {/* Credit Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-line/50 overflow-hidden">
          <ProfileRow
            icon={<CreditCard className="w-4 h-4" />}
            label="Eternal SBI Credit Card"
            badge="NEW"
          />
        </div>

        {/* Your preferences */}
        <SectionCard title="Your preferences">
          <ProfileRow
            icon={<VegIcon type="veg" size={16} />}
            label="Veg Mode"
            value={vegMode ? 'On' : 'Off'}
            onClick={() => setVegMode(!vegMode)}
          />
          <ProfileRow
            icon={<Award className="w-4 h-4" />}
            label="Host Mode"
            value={hostMode ? 'On' : 'Off'}
            onClick={() => setHostMode(!hostMode)}
          />
          <ProfileRow
            icon={<Star className="w-4 h-4" />}
            label="Show personalised ratings"
            onClick={() => setPersonalisedRatings((p) => !p)}
            rightSlot={
              <span
                className={clsx(
                  'w-10 h-6 rounded-full p-0.5 transition-colors flex items-center',
                  personalisedRatings ? 'bg-brand justify-end' : 'bg-line justify-start',
                )}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
              </span>
            }
          />
          <ProfileRow
            icon={<Palette className="w-4 h-4" />}
            label="Appearance"
            value="Automatic"
          />
          <ProfileRow
            icon={<CreditCard className="w-4 h-4" />}
            label="Payment methods"
            onClick={() => navigate('/payment')}
          />
        </SectionCard>

        {/* Food delivery */}
        <SectionCard title="Food delivery">
          <ProfileRow icon={<ShoppingBag className="w-4 h-4" />} label="Your orders" />
          <ProfileRow icon={<BookUser className="w-4 h-4" />} label="Address book" />
          <ProfileRow icon={<Bookmark className="w-4 h-4" />} label="Your collections" />
          <ProfileRow icon={<HeartHandshake className="w-4 h-4" />} label="Manage recommendations" />
          <ProfileRow icon={<TrainFront className="w-4 h-4" />} label="Order on train" />
          <ProfileRow icon={<MessageSquare className="w-4 h-4" />} label="Online ordering help" />
          <ProfileRow icon={<EyeOff className="w-4 h-4" />} label="Hidden Restaurants" />
          <ProfileRow icon={<Store className="w-4 h-4" />} label="Hear from restaurants" />
        </SectionCard>

        {/* Feeding India */}
        <SectionCard title="Feeding India">
          <ProfileRow icon={<HeartHandshake className="w-4 h-4" />} label="Your impact" />
          <div className="mx-4 my-2 px-3 py-2.5 rounded-xl bg-surface-muted text-[13px] text-ink-700 flex items-center gap-2">
            <span className="text-brand">❤️</span>
            <span>
              <strong>1 meal</strong> served! You&rsquo;ve already won a smile.
            </span>
          </div>
          <ProfileRow icon={<FileText className="w-4 h-4" />} label="Annual report FY26" badge="NEW" />
          <ProfileRow icon={<FileText className="w-4 h-4" />} label="Get donation receipt" />
        </SectionCard>

        {/* Dining & experiences */}
        <SectionCard title="Dining & experiences">
          <ProfileRow icon={<Clock className="w-4 h-4" />} label="Your dining transactions" />
          <ProfileRow icon={<Wallet className="w-4 h-4" />} label="Your DineCoins" />
          <ProfileRow icon={<Gift className="w-4 h-4" />} label="Your dining rewards" />
          <ProfileRow icon={<Store className="w-4 h-4" />} label="Your bookings" />
        </SectionCard>

        {/* Gift cards & Enterprise */}
        <SectionCard title="Gift cards & credits">
          <ProfileRow icon={<Gift className="w-4 h-4" />} label="Buy Gift Card" />
          <ProfileRow icon={<CreditCard className="w-4 h-4" />} label="Thalaivaa Credits" />
        </SectionCard>

        <SectionCard title="Thalaivaa Catering &amp; Events">
          <ProfileRow icon={<Building2 className="w-4 h-4" />} label="For employers" />
          <ProfileRow icon={<BookUser className="w-4 h-4" />} label="For employees" />
        </SectionCard>

        {/* More */}
        <SectionCard title="More">
          <ProfileRow icon={<ThumbsUp className="w-4 h-4" />} label="Your feedback" />
          <ProfileRow icon={<Info className="w-4 h-4" />} label="About" />
          <ProfileRow icon={<AlertTriangle className="w-4 h-4" />} label="Report a safety emergency" />
          <ProfileRow icon={<Accessibility className="w-4 h-4" />} label="Accessibility" />
          <ProfileRow icon={<Settings className="w-4 h-4" />} label="Settings" />
          <ProfileRow
            icon={<Power className="w-4 h-4 text-brand" />}
            label="Log out"
            onClick={() => navigate('/login')}
          />
        </SectionCard>

        <div className="pt-4 pb-2 flex flex-col items-center gap-1.5">
          <img
            src="/brand/logo.png"
            alt="Thalaivaa"
            className="h-8 object-contain opacity-90"
          />
          <p className="text-center text-[11px] text-ink-400">
            v1.0.0 • Authentic Flavors, Warm Hospitality
          </p>
        </div>
      </div>
    </div>
  );
}
