// TODO: add code here
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.148.73.112:3000',
});

export default api;
