import React, { useEffect, useState } from 'react';
import { walletService } from '../services/walletService';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PinModal from '../components/PinModal';
import {
  PaymentIcon,
  LockIcon,
  BellIcon,
  HelpIcon,
  LogoutIcon,
  ChevronRightIcon,
  ArrowUpRightIcon,
  ArrowDownLeftIcon
} from '../components/IconPack';

function UserDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPinModal, setShowPinModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const data = await walletService.getCards();
      setCards(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleSetPin = async (pin) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const res = await fetch(`${apiUrl}/auth/set-pin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ pin })
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("Transaction PIN set successfully");
        setShowPinModal(false);
      } else {
        toast.error(data.message || "Failed to set PIN");
      }
    } catch (error) {
      console.error("Set PIN error", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="p-6 w-full space-y-8 animate-fade-in pb-20">
      <PinModal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        onConfirm={handleSetPin}
        title="Set Transaction PIN"
      />

      <h1 className="text-2xl font-display font-bold text-white">My Wallet</h1>

      {/* Cards Carousel - Improved Snapping */}
      <div className="relative -mx-6 px-6">
        <div className="flex gap-4 overflow-x-auto pb-8 snap-x mandatory hide-scrollbar">
          {cards.map(card => (
            <div key={card.id} className={`snap-center shrink-0 w-[85%] max-w-[320px] aspect-[1.586] rounded-[2rem] p-6 flex flex-col justify-between relative overflow-hidden bg-gradient-to-br ${card.color} shadow-2xl shadow-black/30 group transform transition-transform hover:scale-[1.02]`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

              <div className="flex justify-between items-start z-10">
                <span className="font-bold text-white/90 tracking-wider text-sm">{card.type}</span>
                <svg className="w-8 h-8 text-white/80" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.9.66 1.94 1.64h1.71c-.05-1.34-.87-2.57-2.49-2.97V5H10.9v1.69c-1.51.32-2.72 1.3-2.72 2.81 0 1.79 1.49 2.69 3.66 3.21 1.95.46 2.34 1.15 2.34 1.87 0 .53-.39 1.39-2.1 1.39-1.6 0-2.23-.72-2.32-1.64H8.04c.1 1.7 1.36 2.66 2.86 2.97V19h2.34v-1.67c1.52-.29 2.72-1.16 2.73-2.77-.01-2.2-1.9-2.96-3.66-3.42z" /></svg>
              </div>
              <div className="z-10">
                <p className="text-white/70 text-sm mb-2 tracking-widest font-mono">**** **** **** {card.last4}</p>
                <p className="text-3xl font-display font-bold text-white tracking-tight">₹{card.balance.toLocaleString()}</p>
              </div>
            </div>
          ))}
          {/* Add Card Button - Styled to match */}
          <div className="snap-center shrink-0 w-[20%] min-w-[80px] rounded-[2rem] border border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition group active:scale-95">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </div>
            <span className="text-xs text-gray-400 mt-2 font-medium">Add Card</span>
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-5 rounded-3xl flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-xl -mr-10 -mt-10"></div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/5 text-green-400 flex items-center justify-center mb-4 border border-green-500/10">
            <ArrowDownLeftIcon className="w-6 h-6" />
          </div>
          <p className="text-gray-400 text-xs font-medium mb-1">Income</p>
          <p className="text-2xl font-bold text-white">₹4,500</p>
        </div>
        <div className="glass p-5 rounded-3xl flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full blur-xl -mr-10 -mt-10"></div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/5 text-red-400 flex items-center justify-center mb-4 border border-red-500/10">
            <ArrowUpRightIcon className="w-6 h-6" />
          </div>
          <p className="text-gray-400 text-xs font-medium mb-1">Expense</p>
          <p className="text-2xl font-bold text-white">₹1,240</p>
        </div>
      </div>

      {/* Settings List */}
      <div className="glass-card rounded-3xl p-2 overflow-hidden">
        {[
          { label: 'Payment Methods', icon: PaymentIcon },
          { label: 'Set Transaction PIN', icon: LockIcon, action: 'pin' },
          //   { label: 'Security', icon: LockIcon },
          { label: 'Notifications', icon: BellIcon },
          { label: 'Help & Support', icon: HelpIcon },
          { label: 'Logout', icon: LogoutIcon, action: 'logout', color: 'text-red-400', hoverBg: 'hover:bg-red-500/10' }
        ].map((item, i) => {
          const onClick = async () => {
            if (item.action === 'logout') {
              try {
                await logout();
                toast.success('Logged out');
                navigate('/login');
              } catch (err) {
                console.error('Logout error:', err);
                toast.error('Logout failed');
              }
            } else if (item.action === 'pin') {
              setShowPinModal(true);
            } else {
              toast.info(item.label);
            }
          };

          return (
            <div key={i} onClick={onClick} className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition group ${item.hoverBg || 'hover:bg-white/5'}`}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition border border-white/5 ${item.action === 'logout' ? 'bg-red-500/10 text-red-400 group-hover:bg-red-500/20' : 'bg-surface-glass text-gray-400 group-hover:text-white group-hover:bg-primary/20 group-hover:border-primary/20'}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`font-medium transition ${item.color || 'text-gray-300 group-hover:text-white'}`}>{item.label}</span>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-500 group-hover:text-white transition" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UserDashboard;
