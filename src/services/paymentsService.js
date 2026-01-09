import { post, postRaw, get } from '../utils/rest.js';

const BASE = '';

export async function createOrder(amount) {
  // frontend calls backend to create a razorpay order
  return post('/payments/add-money', { amount });
}

// Create a backend-generated shareable payment link (preferred)
// Expected backend response: { short_url, id, status, amount, currency } or similar
export async function createPaymentLink(payload) {
  // payload: { amount, description?, customer? }
  return post('/payments/create-payment-link', payload);
}

export async function transfer(toUserId, amount, pin) {
  return post('/wallet/transfer', { toUserId, amount, pin });
}

export async function withdrawToUpi(amount, upiId) {
  return post('/wallet/withdraw', { amount, upiId });
}

// Verify Razorpay payment from client when webhooks are not configured
export async function verifyPayment(payload) {
  return post('/payments/verify-payment', payload);
}

// Create a request link hosted on our site (not Razorpay short URL)
export async function createRequestLink(payload) {
  // payload: { amount, description, to, pin }
  return post('/payments/request-link', payload);
}

export async function getTransactions() {
  return get('/wallet/transactions');
}

export async function getBalance() {
  return get('/wallet/balance');
}

export async function getPaymentLinkDetails(token) {
  return get(`/payments/link-details?token=${encodeURIComponent(token)}`);
}

export default {
  createOrder,
  createPaymentLink,
  transfer,
  withdrawToUpi,
  getTransactions,
  getBalance,
  getPaymentLinkDetails,
};
