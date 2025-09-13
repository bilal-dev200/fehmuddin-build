import axiosClient from './axiosClient';

export const categoriesApi = {
 getCategories: () =>
    axiosClient.post(`/categories/list`, {
      status: 1, 
    }),
Sociallinks: () => {
  return axiosClient.get(`/social-links/list`);
},
subcribers: (payload = { name: "Guest User", email: "test@example.com" }) => {
  return axiosClient.post(`/subscribers/create`, payload);
}

};
