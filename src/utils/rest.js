// services/api.js
import axios from "axios";


axios.defaults.withCredentials = true;



const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const get = async (url) => {
  const response = await api.get(url);
  return response.data;
};

const post = async (url, data) => {
  const response = await api.post(url, data);
  return response.data;
};

const put = async (url, data) => {
  const response = await api.put(url, data);
  return response.data;
};

const remove = async (url) => {
  const response = await api.delete(url);
  return response.data;
};

// Raw variants return the full axios response (status, headers, data)
const getRaw = async (url) => {
  const response = await api.get(url);
  return response;
};

const postRaw = async (url, data) => {
  const response = await api.post(url, data);
  return response;
};

const putRaw = async (url, data) => {
  const response = await api.put(url, data);
  return response;
};

const removeRaw = async (url) => {
  const response = await api.delete(url);
  return response;
};

export { get, post, put, remove, getRaw, postRaw, putRaw, removeRaw };
