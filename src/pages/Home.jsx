import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { transactionService } from '../services/transactionService';
import { Link } from 'react-router-dom';
import {
  BellIcon,
  SendIcon,
  RequestIcon,
  TopUpIcon,
  BillIcon,
  SavingsIcon,
  MoreIcon,
  LogoIcon
} from '../components/IconPack';

function Home() {
  const { user, wallet, refreshWallet } = useAuth();
  const [balance, setBalance] = useState({ total: 0, currency: 'USD', change: '' });
  const [transactions, setTransactions] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (wallet) {
        const total = wallet.total ?? wallet.balance ?? 0;
        const currency = wallet.currency ?? 'USD';
        setBalance({ total, currency, change: wallet.change ?? '+2.4%' });
      }
      
      // Fetch recent activities from API
      const activities = await transactionService.getRecentActivities(5);
      setTransactions(activities);
    };
    fetchData();
  }, [wallet]);

  const handleCopyId = () => {
    if (user?._id) {
      navigator.clipboard.writeText(user._id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareId = async () => {
    if (user?.id && navigator.share) {
      try {
        await navigator.share({
          title: 'My Wallet ID',
          text: `My Wallet ID: ${user._id}`,
        });
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Share failed:', err);
        }
      }
    }
  };

  return (
    <div className="p-6 w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            {user?.name?.[0] || 'U'}
          </div>
          <div>
            <p className="text-gray-400 text-xs font-medium">Welcome back,</p>
            <h1 className="text-xl font-bold text-white">
              {user?.name || 'User'}
            </h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={refreshWallet}
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white transition active:scale-95"
            title="Refresh balance"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-300 hover:text-white transition active:scale-95">
            <BellIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Balance Card - Premium Look */}
      <div className="glass-card rounded-[2rem] p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -mr-16 -mt-16 pointer-events-none group-hover:bg-primary/30 transition duration-700"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full blur-[60px] -ml-10 -mb-10 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col justify-between h-auto pb-4">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-gray-300 text-sm font-medium mb-1">Total Balance</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-display font-bold text-white tracking-tight">₹{balance.total.toLocaleString()}</span>
                {balance.change && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full font-medium">
                    {balance.change}
                  </span>
                )}
              </div>
            </div>
            <LogoIcon className="w-8 h-8 text-white/50" />
          </div>

          {/* User ID Section */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6 backdrop-blur-md">
            <p className="text-gray-400 text-xs font-medium mb-2">Your Wallet ID</p>
            <div className="flex items-center justify-between gap-2">
              <code className="text-sm text-white font-mono break-all flex-1">
                {user?._id || 'N/A'}
              </code>
              <div className="flex gap-2">
                <button
                  onClick={handleCopyId}
                  disabled={!user?._id}
                  className="px-3 py-1.5 text-xs bg-primary/20 hover:bg-primary/30 text-primary rounded-lg font-medium transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  title="Copy ID"
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
                {navigator.share && (
                  <button
                    onClick={handleShareId}
                    disabled={!user?._id}
                    className="px-3 py-1.5 text-xs bg-secondary/20 hover:bg-secondary/30 text-secondary rounded-lg font-medium transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Share ID"
                  >
                    Share
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <Link to="/send" className="flex-1 bg-white text-surface-dark py-3.5 rounded-xl font-bold text-sm hover:brightness-110 transition active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-white/10">
              <SendIcon className="w-4 h-4" />
              Send
            </Link>
            <Link to="/request" className="flex-1 bg-white/10 border border-white/10 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-white/20 transition active:scale-95 flex items-center justify-center gap-2 backdrop-blur-md">
              <RequestIcon className="w-4 h-4" />
              Request
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-white font-bold text-lg mb-4">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Top Up', icon: TopUpIcon, color: 'text-green-400 bg-green-400/10 hover:bg-green-400/20' },
            { label: 'Bill', icon: BillIcon, color: 'text-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20' },
            { label: 'Savings', icon: SavingsIcon, color: 'text-purple-400 bg-purple-400/10 hover:bg-purple-400/20' },
            { label: 'More', icon: MoreIcon, color: 'text-blue-400 bg-blue-400/10 hover:bg-blue-400/20' }
          ].map((action, i) => (
            <div key={i} className="flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${action.color} transition-all duration-300 group-hover:scale-105 group-active:scale-95 border border-white/5`}>
                <action.icon className="w-7 h-7" />
              </div>
              <span className="text-xs text-gray-400 font-medium group-hover:text-white transition">{action.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="pb-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-white">Recent Activity</h2>
          <Link to="/history" className="text-sm text-primary hover:text-blue-300 font-medium transition">See all</Link>
        </div>
        <div className="space-y-3">
          {transactions.slice(0, 4).map(tx => (
            <div key={tx.id} className="glass p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-glass flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition">
                  {/* Placeholder avatar or initial */}
                  {tx.avatar ? (
                    <img src={tx.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-lg font-bold text-gray-500">{tx.receiver?.[0]}</span>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-white group-hover:text-primary transition">{tx.type === 'sent' ? tx.receiver : tx.sender}</p>
                  <p className="text-xs text-gray-400">{tx.date}</p>
                </div>
              </div>
              <span className={`font-bold font-display ${tx.type === 'received' ? 'text-green-400' : 'text-white'}`}>
                {tx.type === 'received' ? '+' : '-'}₹{tx.amount}
              </span>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-8 text-gray-500 bg-white/5 rounded-2xl border border-dashed border-white/10">
              No recent transactions
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
