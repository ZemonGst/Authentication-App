import { apiClient } from '../apiClient';

export const registerApi = async (userData) => {
  return apiClient('/users/register', {
    method: 'POST',
    body: userData,
  });
};
