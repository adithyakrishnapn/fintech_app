import React, { useMemo, useState } from 'react';
import { usePayments } from '../hooks/usePayments';
import { RequestIcon } from '../components/IconPack';
import PaymentStatus from '../components/PaymentStatus';

export default function Request() {
  const [from, setFrom] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [paymentStatus, setPaymentStatus] = useState({ status: 'idle', message: '', title: '' });
  const { createOrder, createPaymentLink, loading } = usePayments();
  const [shareUrl, setShareUrl] = useState('');

  const handleRequest = async (e) => {
    e.preventDefault();
    try {
      setShareUrl('');

      // OPTION 1: Try backend Payment Link (Razorpay Payment Links API)
      try {
        const linkRes = await createPaymentLink({ amount: Number(amount), description: message, customer: from });
        const shortUrl = linkRes?.short_url || linkRes?.share_url || linkRes?.url;
        if (shortUrl) {
          setShareUrl(shortUrl);
          setPaymentStatus({ status: 'success', message: 'Payment link created successfully', title: 'Start Sharing' });
          return;
        }
      } catch (err) {
        console.log('Payment link endpoint not available, using fallback');
      }

      // OPTION 2 (Fallback): Create order and generate in-app shareable URL
      const res = await createOrder(Number(amount));
      const { orderId, amount: amt, currency, key_id } = res || {};
      if (orderId && key_id) {
        const origin = window.location.origin;
        const params = new URLSearchParams({
          orderId,
          amount: String(amt ?? amount),
          currency: currency || 'INR',
          key_id,
          desc: message || 'Payment Request',
          to: from || ''
        }).toString();
        const url = `${origin}/pay?${params}`;
        setShareUrl(url);
        setPaymentStatus({ status: 'success', message: 'Shareable link ready', title: 'Link Created' });
      } else {
        setPaymentStatus({ status: 'failure', message: 'Order created but no shareable link available', title: 'Warning' });
      }
    } catch (err) {
      console.error(err);
      setPaymentStatus({ status: 'failure', message: err?.response?.data?.message || 'Failed to create request' });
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

      <h1 className="text-2xl font-display font-bold text-white mb-8">Request Money</h1>

      <form onSubmit={handleRequest} className="space-y-6 flex-1">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">From (Email / UPI ID)</label>
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-black/30 transition"
            placeholder="payer@example.com"
          />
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
              className="w-full bg-black/20 border border-white/10 rounded-2xl pl-10 pr-5 py-4 text-white font-bold text-lg placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-black/30 transition"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-400 ml-1">Message</label>
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:bg-black/30 transition"
            placeholder="Dinner split"
          />
        </div>

        <div className="pt-4">
          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? 'Creating...' : (
              <>
                <RequestIcon className="w-5 h-5" />
                Create Request
              </>
            )}
          </button>
        </div>
      </form>

      <div className="mt-8">
        <p className="text-center text-xs text-gray-500">This will generate a payment link to share.</p>
        {shareUrl && (
          <div className="mt-4 glass p-4 rounded-2xl border border-white/10">
            <div className="text-xs text-gray-400 mb-2">Shareable Link</div>
            <div className="flex items-center gap-2">
              <input
                readOnly
                value={shareUrl}
                className="flex-1 bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-white text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  setPaymentStatus({ status: 'success', message: 'Link copied to clipboard', title: 'Copied!' });
                }}
                className="px-3 py-2 text-xs font-bold rounded-lg bg-white/10 hover:bg-white/20"
              >Copy</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

