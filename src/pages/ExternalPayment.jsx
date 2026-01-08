import React, { useState } from 'react';
import { usePayments } from '../hooks/usePayments';
import { useAuth } from '../context/AuthContext';
import { BillIcon } from '../components/IconPack';
import PaymentStatus from '../components/PaymentStatus';

export default function ExternalPayment() {
  const [beneficiary, setBeneficiary] = useState('');
  const [account, setAccount] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [amount, setAmount] = useState('');
  const [paymentStatus, setPaymentStatus] = useState({ status: 'idle', message: '', title: '' });
  const { withdraw, loading } = usePayments();
  const { refreshWallet } = useAuth();

  const handleExternal = async (e) => {
    e.preventDefault();
    try {
      await withdraw(Number(amount), account);
      setPaymentStatus({ status: 'success', message: 'Withdrawal initiated successfully', title: 'Processing' });
      setBeneficiary(''); setAccount(''); setIfsc(''); setAmount('');
      // Refresh wallet balance after successful withdrawal
      await refreshWallet();
    } catch (err) {
      console.error(err);
      setPaymentStatus({ status: 'failure', message: err?.response?.data?.message || 'Withdrawal failed' });
    }
  }

  return (
    <div className="p-6 w-full min-h-[80vh] flex flex-col animate-fade-in relative">
      <PaymentStatus
        status={paymentStatus.status}
        message={paymentStatus.message}
        title={paymentStatus.title}
        onClose={() => setPaymentStatus({ ...paymentStatus, status: 'idle' })}
      />

      <h1 className="text-2xl font-display font-bold text-white mb-8">Bank Transfer</h1>

      <form onSubmit={handleExternal} className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Beneficiary Name</label>
          <input
            value={beneficiary}
            onChange={e => setBeneficiary(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-black/30 transition"
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Account Number / UPI ID</label>
          <input
            value={account}
            onChange={e => setAccount(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-black/30 transition"
            placeholder="1234567890 or vpa@upi"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">IFSC Code (Optional)</label>
          <input
            value={ifsc}
            onChange={e => setIfsc(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-black/30 transition uppercase"
            placeholder="ABCD0123456"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Amount</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
            <input
              value={amount}
              onChange={e => setAmount(e.target.value)}
              type="number"
              className="w-full bg-black/20 border border-white/10 rounded-2xl pl-10 pr-5 py-4 text-white font-bold text-lg placeholder-gray-600 focus:outline-none focus:border-blue-500/50 focus:bg-black/30 transition"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? 'Processing...' : (
              <>
                <BillIcon className="w-5 h-5" />
                Proceed to Pay
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

