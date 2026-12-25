import API from './api';

export const getCurrentUser = async () => {
  const { data } = await API.get('/auth/me');
  return data;
};

export const loginRequest = async (email, password) => {
  const { data } = await API.post('/auth/login', { email, password });
  return data;
};

export const registerRequest = async (name, email, password) => {
  const { data } = await API.post('/auth/register', { name, email, password });
  return data;
};
