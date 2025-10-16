// axios基础的封装
import axios from 'axios';

const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
});

// 请求拦截器
httpInstance.interceptors.request.use(
  config => {
    // 在请求发送之前做些什么
    return config;
  },
  error => {
    // 处理请求错误
    return Promise.reject(error);
  }
);
// 响应拦截器
httpInstance.interceptors.response.use(
  response => {
    // 在响应数据到达组件之前做些什么
    return response.data;
  },
  error => {
    // 处理响应错误
    return Promise.reject(error);
  }
);

export default httpInstance;
