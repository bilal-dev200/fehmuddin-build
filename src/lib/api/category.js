import axiosClient from './axiosClient';

export const categoriesApi = {
 getCategories: () =>
    axiosClient.post(`/categories/list`, {
      status: 1, 
    }),

  getCategoriesById: (id) => {
    return axiosClient.get(`/categories/Findby/${id}`);
  },

Sociallinks: () => {
  return axiosClient.get(`/social-links/list`);
},
subcribers: (payload = { name: "Guest User", email: "test@example.com" }) => {
  return axiosClient.post(`/subscribers/create`, payload);
},
subCategories:()=>{
    return axiosClient.get(`subcategories/list`)
},
Banner:()=>{
    return axiosClient.get(`/gallery/list`)
},
BooksFilterByTag:()=>{
return axiosClient.get(`books/filter-by-tag`)
},
// yearWise:()=>{
//     return axiosClient.get(`/books/filter`)
// }
 yearWise: (year, month) => {
    if (year && month) {
      return axiosClient.get(`/books/filter?year=${year}&month=${month}`);
    }
    return axiosClient.get(`/books/filter`); // default
  },

  contactInfo:()=>{
    return axiosClient.get(`/settings/get`)
  }
};


