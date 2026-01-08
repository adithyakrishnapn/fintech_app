export const walletService = {
    getBalance: async () => {
        // Simulate fetching balance
        return {
            total: 12450.50,
            currency: 'USD',
            change: '+2.5%' // Daily change
        };
    },

    getCards: async () => {
        return [
            { id: 1, type: 'Visa', last4: '4242', balance: 5000, color: 'from-purple-600 to-indigo-600' },
            { id: 2, type: 'Mastercard', last4: '8899', balance: 2450.50, color: 'from-gray-700 to-black' },
            { id: 3, type: 'Debit', last4: '1234', balance: 5000, color: 'from-blue-500 to-cyan-500' }
        ];
    }
};
