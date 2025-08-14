import axios from 'axios';
import { auth } from '../config/firebase';


//DEVELOPEMENT
// const API_URL = 'http://localhost:5000/api';

// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });
// console.log(API_URL)
// console.log(api)

const API_URL = 'https://blogspace-backend-2dn4.onrender.com/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});



// Add a request interceptor to include the auth token
api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const postAPI = {
  getAllPosts: () => api.get('/posts'),
  getPost: (id) => api.get(`/posts/${id}`),
  createPost: (formData) => {
    return api.post('/posts', formData,{
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  updatePost: (id, formData) => {
    return api.put(`/posts/${id}`, formData,{
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deletePost: (id) => api.delete(`/posts/${id}`),
};