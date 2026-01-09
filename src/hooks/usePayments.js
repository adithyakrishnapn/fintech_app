import { useState, useCallback } from 'react';
import * as paymentsService from '../services/paymentsService.js';

export function usePayments() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const createOrder = useCallback(async (amount) => {
    setLoading(true); setError(null);
    try {
      const res = await paymentsService.createOrder(amount);
      return res;
    } catch (err) {
      setError(err);
      throw err;
    } finally { setLoading(false); }
  }, []);

  const createPaymentLink = useCallback(async (payload) => {
    setLoading(true); setError(null);
    try {
      const res = await paymentsService.createPaymentLink(payload);
      return res;
    } catch (err) {
      setError(err);
      throw err;
    } finally { setLoading(false); }
  }, []);

  const transfer = useCallback(async (toUserId, amount, pin) => {
    setLoading(true); setError(null);
    try {
      const res = await paymentsService.transfer(toUserId, amount, pin);
      return res;
    } catch (err) {
      setError(err);
      throw err;
    } finally { setLoading(false); }
  }, []);

  const withdraw = useCallback(async (amount, upiId) => {
    setLoading(true); setError(null);
    try {
      const res = await paymentsService.withdrawToUpi(amount, upiId);
      return res;
    } catch (err) {
      setError(err);
      throw err;
    } finally { setLoading(false); }
  }, []);

  const fetchTransactions = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await paymentsService.getTransactions();
      return res.transactions ?? res;
    } catch (err) {
      setError(err);
      throw err;
    } finally { setLoading(false); }
  }, []);

  return { loading, error, createOrder, createPaymentLink, transfer, withdraw, fetchTransactions };
}

export default usePayments;
