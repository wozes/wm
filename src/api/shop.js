//账号相关接口
import request from '../utils/request'


export const shopInfo = function () {
    return request({
        url:'/shop/info',
        method:'get',
    })
}