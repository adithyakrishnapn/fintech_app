import React from 'react';
import { BillIcon } from './IconPack'; // Assuming generic icon if not provided

export default function PaymentItem({ tx }) {
  return (
    <div className="p-4 flex items-center justify-between group-hover:bg-white/5 transition">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
          <BillIcon className="w-5 h-5 opacity-70" />
        </div>
        <div>
          <p className="font-bold text-white text-sm">{tx.title || 'Transaction'}</p>
          <p className="text-xs text-gray-400">{tx.date || 'Today'}</p>
        </div>
      </div>
      <div className={`font-bold font-mono ${tx.type === 'received' ? 'text-green-400' : 'text-white'}`}>
        {tx.type === 'received' ? '+' : '-'}${tx.amount}
      </div>
    </div>
  )
}

