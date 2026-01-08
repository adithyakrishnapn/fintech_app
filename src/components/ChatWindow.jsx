import React, { useState } from 'react';

export default function ChatWindow(){
  const [messages, setMessages] = useState([
    { id: 1, from: 'them', text: 'Hi, I sent the money.', time: '10:02' },
    { id: 2, from: 'me', text: 'Received, thanks!', time: '10:03' },
  ]);
  const [input, setInput] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), from: 'me', text: input.trim(), time: 'Now' }]);
    setInput('');
  }

  return (
    <div className="bg-slate-800/30 rounded-2xl p-4 h-96 flex flex-col">
      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {messages.map(m => (
          <div key={m.id} className={`max-w-xs p-3 rounded-xl ${m.from === 'me' ? 'ml-auto bg-purple-600 text-white' : 'bg-slate-700/40 text-gray-200'}`}>
            <div className="text-sm">{m.text}</div>
            <div className="text-xs text-gray-400 mt-1">{m.time}</div>
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex gap-3">
        <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white" placeholder="Write a message..." />
        <button className="px-4 py-2 rounded-xl bg-purple-600 text-white">Send</button>
      </form>
    </div>
  )
}
