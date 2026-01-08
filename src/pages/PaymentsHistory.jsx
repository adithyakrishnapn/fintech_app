import React, { useEffect, useState } from 'react';
import PaymentItem from '../components/PaymentItem';
import { transactionService } from '../services/transactionService';
import { toast } from 'react-toastify';

export default function PaymentsHistory() {
  const [txs, setTxs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await transactionService.getAllTransactions();
        setTxs(data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load transactions');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="p-6 w-full animate-fade-in pb-20">
      <h1 className="text-2xl font-display font-bold text-white mb-6">Transaction History</h1>

      <div className="space-y-3">
        {loading && <div className="text-gray-400 text-center py-4">Loading transactions...</div>}

        {!loading && txs.length === 0 && (
          <div className="text-center py-12 text-gray-500 bg-white/5 rounded-3xl border border-dashed border-white/10">
            No transactions found
          </div>
        )}

        {!loading && txs.map(tx => (
          <div key={tx.id} className="glass p-4 rounded-2xl flex items-center justify-between hover:bg-white/10 transition cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface-glass flex items-center justify-center border border-white/5 group-hover:border-primary/30 transition">
                {tx.avatar ? (
                  <img src={tx.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-lg font-bold text-gray-500">
                    {tx.category === 'topup' ? '💰' : 
                     tx.category === 'withdrawal' ? '🏦' : 
                     tx.type === 'received' ? '📥' : '📤'}
                  </span>
                )}
              </div>
              <div>
                <p className="font-semibold text-white group-hover:text-primary transition">
                  {tx.category === 'transfer' 
                    ? (tx.type === 'sent' ? tx.receiver : tx.sender)
                    : tx.description || tx.category}
                </p>
                <p className="text-xs text-gray-400">
                  {typeof tx.date === 'string' ? tx.date : new Date(tx.date).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className={`font-bold font-display ${
                tx.type === 'received' || tx.type === 'credit' ? 'text-green-400' : 'text-white'
              }`}>
                {tx.type === 'received' || tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toFixed(2)}
              </span>
              {tx.category && (
                <p className="text-xs text-gray-500 capitalize">{tx.category}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

