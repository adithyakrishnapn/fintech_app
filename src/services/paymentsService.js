import { post, postRaw, get } from '../utils/rest.js';

const BASE = '';

export async function createOrder(amount) {
  // frontend calls backend to create a razorpay order
  return post('/wallet/add-money', { amount });
}

// Create a backend-generated shareable payment link (preferred)
// Expected backend response: { short_url, id, status, amount, currency } or similar
export async function createPaymentLink(payload) {
  // payload: { amount, description?, customer? }
  return post('/wallet/create-payment-link', payload);
}

export async function transfer(toUserId, amount) {
  return post('/wallet/transfer', { toUserId, amount });
}

export async function withdrawToUpi(amount, upiId) {
  return post('/wallet/withdraw', { amount, upiId });
}

export async function getTransactions() {
  return get('/wallet/transactions');
}

export async function getBalance() {
  return get('/wallet/balance');
}

export default {
  createOrder,
  createPaymentLink,
  transfer,
  withdrawToUpi,
  getTransactions,
  getBalance,
};
