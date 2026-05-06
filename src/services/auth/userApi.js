import { apiClient } from '../apiClient';

export const getCurrentUserApi = async () => {
  return apiClient('/users/current-user');
};
