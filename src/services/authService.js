import { postRaw, post, get } from '../utils/rest.js';

export function signUp(formData) {
  return postRaw('/auth/signup', formData);
}

export function login(formData) {
  // return raw response so callers can inspect status and headers
  return postRaw('/auth/login', formData);
}

export async function getDetails() {
  // returns { user, wallet }
  return get('/auth/details');
}