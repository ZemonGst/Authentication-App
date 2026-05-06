import { apiClient } from '../apiClient';

export const logoutApi = async () => {
  return apiClient('/users/logout', {
    method: 'POST',
  });
};
