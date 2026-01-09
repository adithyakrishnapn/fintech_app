import React, { useState } from 'react';

export default function PinModal({ isOpen, onClose, onConfirm, title = "Enter Check PIN" }) {
    const [pin, setPin] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (pin.length < 4) return;
        onConfirm(pin);
        setPin('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-surface-glass border border-white/10 p-6 rounded-3xl w-full max-w-sm shadow-2xl scale-100 animate-scale-in">
                <h3 className="text-xl font-bold text-white mb-4 text-center">{title}</h3>
                <p className="text-gray-400 text-sm text-center mb-6">
                    Please enter your 4-digit transaction PIN to proceed.
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex justify-center">
                        <input
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                            maxLength={4}
                            className="text-center text-3xl tracking-[1em] w-48 bg-transparent border-b-2 border-white/20 text-white focus:outline-none focus:border-primary transition-colors py-2 font-mono"
                            autoFocus
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl bg-white/5 text-gray-300 hover:bg-white/10 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={pin.length < 4}
                            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition-transform"
                        >
                            Confirm
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
