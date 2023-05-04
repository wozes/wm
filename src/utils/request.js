//通用工具函数
import axios from "axios";

import { Message } from 'element-ui';
//服务器地址
axios.defaults.baseURL = 'http://127.0.0.1:5000'

//配置响应超时时间2.5秒
axios.defaults.timeout = 2500;

//添加请求拦截器
axios.interceptors.request.use(function (config) {
    //在发送请求之前做些什么
    config.headers.Authorization = localStorage.getItem('token')
    return config;

}, function (error) {
    return Promise.reject(error);
});
//添加响应拦截器
axios.interceptors.response.use(function (response) {
    //对响应数据做点什么
    // console.log('响应拦截器', response);
    let data = response.data
    //请求失败
    if (data.code === 1) {
        Message({
            type: 'error',
            message: data.msg
        })
        return new Promise(() => { })
    }
    //参数错误
    if (data.code === 5001) {
        Message({
            type: 'error',
            message: data.msg
        })
        //返回一个空的promise,不能执行后面的then
        return new Promise(() => { })
    }
    return response;
}, function (error) {

    //对响应数据做点什么
    return Promise.reject(error)
})


//导出axios
export default axios
