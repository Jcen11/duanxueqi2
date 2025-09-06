import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
    baseURL: "http://127.0.0.1:4523/m1/7039190-6759149-default",
    timeout: 5000
})
request.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
}, error => {
    return Promise.reject(error)
})

request.interceptors.response.use(response => {
    return response.data
}, error => {
    ElMessage.error(error || '请求失败')
    return Promise.reject(error || '请求失败')
})

export default request
