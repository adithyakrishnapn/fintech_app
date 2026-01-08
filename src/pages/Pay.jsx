import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PaymentStatus from '../components/PaymentStatus';
import { verifyPayment, getPaymentLinkDetails } from '../services/paymentsService';
import { toast } from 'react-toastify';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

function loadRazorpayScript(src) {
  return new Promise((resolve) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve(true);
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function Pay() {
  const q = useQuery();
  const token = q.get('token') || '';
  const [details, setDetails] = useState({ orderId: '', key_id: '', amount: 0, currency: 'INR', desc: 'Payment', to: '', displayAmount: 0 });
  const [ready, setReady] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState({ status: 'idle', message: '', title: '' });

  useEffect(() => {
    loadRazorpayScript('https://checkout.razorpay.com/v1/checkout.js').then((ok) => {
      if (!ok) setPaymentStatus({ status: 'failure', message: 'Failed to load payment SDK' });
      setReady(ok);
    });
  }, []);

  // Resolve tokenized link or fallback to query params
  useEffect(() => {
    const resolve = async () => {
      try {
        if (token) {
          const d = await getPaymentLinkDetails(token);
          setDetails({
            orderId: d.orderId,
            key_id: d.key_id,
            amount: Number(d.amount || 0),
            currency: d.currency || 'INR',
            desc: d.desc || 'Payment',
            to: d.to || '',
            displayAmount: Number(d.displayAmount || 0)
          });
          return;
        }
        // fallback: use query params (legacy)
        const orderId = q.get('orderId') || '';
        const key_id = q.get('key_id') || '';
        const amount = Number(q.get('amount') || 0);
        const currency = q.get('currency') || 'INR';
        const desc = q.get('desc') || 'Payment';
        const to = q.get('to') || '';
        setDetails({ orderId, key_id, amount, currency, desc, to, displayAmount: Number(q.get('amount') || 0) });
      } catch (err) {
        console.error('Failed to resolve payment link', err);
        setPaymentStatus({ status: 'failure', message: err?.response?.data?.message || 'Invalid or expired link' });
      }
    };
    resolve();
  }, [token, q]);

  const launch = useCallback(() => {
    if (!window.Razorpay) {
      setPaymentStatus({ status: 'failure', message: 'Payment SDK not ready' });
      return;
    }
    const { key_id, orderId, amount, currency, desc, to } = details;
    if (!key_id || !orderId) {
      setPaymentStatus({ status: 'failure', message: 'Missing payment details' });
      return;
    }

    const options = {
      key: key_id,
      order_id: orderId,
      amount: amount, // paise
      currency,
      name: 'Fintech App',
      description: desc,
      notes: { to },
      handler: async function (response) {
        try {
          const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = response;
          await verifyPayment({
            razorpay_payment_id,
            razorpay_order_id,
            razorpay_signature
          });
          setPaymentStatus({ status: 'success', message: 'Payment successful and wallet updated', title: 'Paid!' });
        } catch (err) {
          console.error('Verify payment failed', err);
          toast.error(err?.response?.data?.message || 'Payment succeeded but wallet update failed');
          setPaymentStatus({ status: 'failure', message: 'Payment succeeded but wallet update failed', title: 'Verify Failed' });
        }
      },
      modal: {
        ondismiss: function () {
          // No-op for now
        }
      },
      theme: { color: '#7c3aed' },
    };

    const rz = new window.Razorpay(options);
    rz.open();
  }, [details]);

  return (
    <div className="p-6 w-full min-h-[80vh] flex flex-col items-center justify-center animate-fade-in gap-6 relative">
      <PaymentStatus
        status={paymentStatus.status}
        message={paymentStatus.message}
        title={paymentStatus.title}
        onClose={() => setPaymentStatus({ ...paymentStatus, status: 'idle' })}
      />

      <div className="text-center space-y-2">
        <h1 className="text-2xl font-display font-bold text-white">Complete Payment</h1>
        <p className="text-gray-400 text-sm">{details.desc}{details.to ? ` • To: ${details.to}` : ''}</p>
      </div>

      <div className="glass p-6 rounded-3xl border border-white/10 text-center">
        <div className="text-gray-400 text-xs">Amount</div>
        <div className="text-white font-bold text-3xl">₹ {details.displayAmount}</div>
      </div>

      <button
        disabled={!ready || !details.orderId || !details.key_id}
        onClick={launch}
        className="px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold disabled:opacity-50"
      >
        {ready ? 'Pay Now' : 'Loading…'}
      </button>

      {!details.orderId || !details.key_id ? (
        <p className="text-xs text-red-400">Missing order information.</p>
      ) : null}
    </div>
  );
}
