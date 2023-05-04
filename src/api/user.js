//账号相关接口
import request from '../utils/request'

//登录接口
export const login = data => request.post('/users/checkLogin', data)

//添加账号
export const accountAdd = data => request.post('/users/add', data)

//账号列表

export const accountList = function (params) {
    return request({
        url: '/users/list',
        method: 'get',
        params
    })
}

//修改账号
export const accountEdit = function (data) {
    return request({
        url: '/users/edit',
        method: 'post',
        data
    })
}

//删除账号
export const accountDel = function (params) {
    return request({
        url: '/users/del',
        method: 'get',
        params
    })
}

//批量删除
export const accountMulDel = function (params) {
    return request({
        url: 'users/batchdel',
        method: 'get',
        params
    })
}

//获取账号信息
export const accountInfo = () => {
    return request({
        url: '/users/info',
        method: 'get'
    })
}
//修改用户头像
export const avatarEdit = params => {
    return request({
        url: '/users/avataredit',
        method: 'get',
        params
    })
}