import React from 'react';
import ChatWindow from '../components/ChatWindow';

export default function Chat() {
  return (
    <div className="p-4 w-full h-[calc(100vh-6rem)] flex flex-col md:flex-row gap-4 animate-fade-in pb-20">
      {/* Mobile: Switch view or Stack? For now, simpler stack or hidden list on mobile if inside chat. 
           But ChatWindow usually takes full screen on mobile.
           Let's assume this page renders the ChatWindow which handles the conversation.
           The side list is usually hidden on mobile.
       */}
      <div className="hidden md:block w-1/3 bg-surface-glass rounded-[2rem] p-4 border border-white/5 h-full overflow-y-auto">
        <h2 className="text-xl font-bold text-white mb-4 pl-2">Messages</h2>
        <div className="space-y-2">
          <div className="p-4 rounded-2xl bg-white/10 border-l-4 border-primary cursor-pointer hover:bg-white/15 transition">
            <p className="font-bold text-white">Alice</p>
            <p className="text-xs text-gray-400 truncate">You requested ₹12</p>
          </div>
          <div className="p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition">
            <p className="font-bold text-gray-300">Bob</p>
            <p className="text-xs text-gray-500 truncate">Payment sent</p>
          </div>
          <div className="p-4 rounded-2xl hover:bg-white/5 cursor-pointer transition">
            <p className="font-bold text-gray-300">Support</p>
            <p className="text-xs text-gray-500 truncate">Ticket #1234</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-surface-glass rounded-[2rem] border border-white/5 overflow-hidden flex flex-col h-full relative shadow-2xl shadow-black/20">
        {/* On mobile this takes full width/height */}
        <ChatWindow />
      </div>
    </div>
  )
}

