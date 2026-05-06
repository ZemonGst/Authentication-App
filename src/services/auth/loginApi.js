import { apiClient } from '../apiClient';

export const loginApi = async (credentials) => {
  return apiClient('/users/login', {
    method: 'POST',
    body: credentials,
  });
};
