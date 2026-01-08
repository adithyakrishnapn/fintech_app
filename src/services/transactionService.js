import { get } from '../utils/rest.js';

const API_URL = import.meta.env.VITE_API_URL;

export const transactionService = {
    getTransactions: async (limit = 50) => {
        try {
            const response = await get(`${API_URL}/wallet/transactions?limit=${limit}`);
            return response.transactions || [];
        } catch (error) {
            console.error('Failed to fetch transactions:', error);
            return [];
        }
    },

    getRecentActivities: async (limit = 5) => {
        try {
            const response = await get(`${API_URL}/wallet/recent-activities?limit=${limit}`);
            return response.activities || [];
        } catch (error) {
            console.error('Failed to fetch recent activities:', error);
            return [];
        }
    },

    getAllTransactions: async () => {
        try {
            const response = await get(`${API_URL}/wallet/transactions?limit=100`);
            return response.transactions || [];
        } catch (error) {
            console.error('Failed to fetch all transactions:', error);
            return [];
        }
    }
};
