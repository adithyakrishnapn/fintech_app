import React, { useState } from 'react';
import { usePayments } from '../hooks/usePayments';
import { useAuth } from '../context/AuthContext';
import { SendIcon } from '../components/IconPack';
import PaymentStatus from '../components/PaymentStatus';

export default function Send() {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [paymentStatus, setPaymentStatus] = useState({ status: 'idle', message: '', title: '' });
  const { transfer, loading } = usePayments();
  const { refreshWallet } = useAuth();

  const handleSend = async (e) => {
    e.preventDefault();
    try {
      await transfer(to, Number(amount));
      setPaymentStatus({ status: 'success', message: 'Transfer successful', title: 'Sent!' });
      setTo(''); setAmount(''); setNote('');
      // Refresh wallet balance after successful transfer
      await refreshWallet();
    } catch (err) {
      console.error(err);
      setPaymentStatus({ status: 'failure', message: err?.response?.data?.message || 'Transfer failed' });
    }
  };

  return (
    <div className="p-6 w-full min-h-[80vh] flex flex-col animate-fade-in relative">
      <PaymentStatus
        status={paymentStatus.status}
        message={paymentStatus.message}
        title={paymentStatus.title}
        onClose={() => setPaymentStatus({ ...paymentStatus, status: 'idle' })}
      />

      <h1 className="text-2xl font-display font-bold text-white mb-8">Send Money</h1>

      <form onSubmit={handleSend} className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Recipient ID / Email</label>
          <div className="relative">
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              required
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-black/30 transition"
              placeholder="Enter recipient"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Amount</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              type="number"
              className="w-full bg-black/20 border border-white/10 rounded-2xl pl-10 pr-5 py-4 text-white font-bold text-lg placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-black/30 transition"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Note (Optional)</label>
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-black/30 transition"
            placeholder="What's this for?"
          />
        </div>

        <div className="pt-4">
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? 'Sending...' : (
              <>
                <SendIcon className="w-5 h-5" />
                Send Money
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

