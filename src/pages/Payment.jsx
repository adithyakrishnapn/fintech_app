import React from 'react';
import { Link } from 'react-router-dom';
import { SendIcon, RequestIcon, BillIcon, ArrowUpRightIcon } from '../components/IconPack';

function Payment() {
  return (
    <div className="p-6 w-full space-y-8 animate-fade-in pb-20">
      <h1 className="text-2xl font-display font-bold text-white">Payments</h1>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/send" className="group glass-card p-6 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition border border-white/5 shadow-2xl shadow-black/20">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition duration-300">
            <SendIcon className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <h3 className="font-bold text-lg text-white">Send</h3>
            <p className="text-gray-400 text-xs">To Friend</p>
          </div>
        </Link>
        <Link to="/request" className="group glass-card p-6 rounded-[2rem] flex flex-col items-center justify-center gap-4 hover:bg-white/10 transition border border-white/5 shadow-2xl shadow-black/20">
          <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition duration-300">
            <RequestIcon className="w-8 h-8 text-purple-400" />
          </div>
          <div className="text-center">
            <h3 className="font-bold text-lg text-white">Request</h3>
            <p className="text-gray-400 text-xs">From Contact</p>
          </div>
        </Link>
      </div>

      {/* Secondary Actions List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">More Options</h2>

        <Link to="/external" className="glass p-5 rounded-3xl flex items-center justify-between group active:scale-98 transition cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <BillIcon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-white">Bank Transfer</h4>
              <p className="text-xs text-gray-400">Send to bank account</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition">
            <ArrowUpRightIcon className="w-5 h-5 text-gray-400" />
          </div>
        </Link>

        <Link to="/history" className="glass p-5 rounded-3xl flex items-center justify-between group active:scale-98 transition cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <BillIcon className="w-6 h-6" /> {/* Reusing Bill icon for History/Statement generic */}
            </div>
            <div>
              <h4 className="font-bold text-white">History</h4>
              <p className="text-xs text-gray-400">View all transactions</p>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition">
            <ArrowUpRightIcon className="w-5 h-5 text-gray-400" />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Payment;
