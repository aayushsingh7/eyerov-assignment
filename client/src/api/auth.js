import request from "../lib/api";

export const registerUser = (payload) => {
  return request('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const loginUser = (payload) => {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
};

export const logoutUser = () => {
  return request('/api/auth/logout', {
    method: 'POST',
  });
};

export const getCurrentUser = () => {
  return request('/api/auth/me');
};
