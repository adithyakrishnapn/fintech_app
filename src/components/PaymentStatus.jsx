import React, { useEffect, useState } from 'react';

export default function PaymentStatus({ status, message, title, onClose }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (status !== 'idle') {
            setVisible(true);
            if (status === 'success') {
                const timer = setTimeout(() => {
                    handleClose();
                }, 3000); // Auto close success after 3s
                return () => clearTimeout(timer);
            }
        }
    }, [status]);

    const handleClose = () => {
        setVisible(false);
        setTimeout(() => {
            onClose();
        }, 300); // Allow exit animation to finish
    };

    if (status === 'idle' && !visible) return null;

    const isSuccess = status === 'success';

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${visible ? 'opacity-100 backdrop-blur-md bg-black/40' : 'opacity-0 pointer-events-none'}`}>
            <div
                className={`bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl backdrop-blur-xl max-w-sm w-full text-center transform transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) ${visible ? 'scale-100 translate-y-0' : 'scale-90 translate-y-4'}`}
            >
                <div className="mb-6 relative h-24 w-24 mx-auto flex items-center justify-center">
                    {/* Animated Background Blob */}
                    <div className={`absolute inset-0 rounded-full blur-xl opacity-50 animate-pulse ${isSuccess ? 'bg-green-500' : 'bg-red-500'}`}></div>

                    {/* Main Icon Circle */}
                    <div className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center border-2 ${isSuccess ? 'border-green-400 bg-green-500/20' : 'border-red-400 bg-red-500/20'}`}>
                        {isSuccess ? (
                            <svg className="w-10 h-10 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" className="animate-[draw_0.6s_ease-out_forwards]" style={{ strokeDasharray: 24, strokeDashoffset: 24 }} />
                            </svg>
                        ) : (
                            <svg className="w-10 h-10 text-red-400 drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" className="animate-[draw_0.6s_ease-out_forwards]" style={{ strokeDasharray: 24, strokeDashoffset: 24 }} />
                            </svg>
                        )}
                    </div>
                </div>

                <h2 className={`text-2xl font-bold mb-2 ${isSuccess ? 'text-green-400' : 'text-red-400'}`}>
                    {title || (isSuccess ? 'Success!' : 'Failed')}
                </h2>

                <p className="text-gray-300 mb-8 font-medium">
                    {message}
                </p>

                <button
                    onClick={handleClose}
                    className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${isSuccess
                            ? 'bg-gradient-to-r from-green-500 to-emerald-600 shadow-green-500/25 hover:shadow-green-500/40'
                            : 'bg-gradient-to-r from-red-500 to-rose-600 shadow-red-500/25 hover:shadow-red-500/40'
                        }`}
                >
                    {isSuccess ? 'Continue' : 'Try Again'}
                </button>
            </div>
        </div>
    );
}
