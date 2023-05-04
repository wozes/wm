import request from '@/utils/request'

//查询分类名称
export const goodsCateName = () => {
    return request({
        url: '/goods/categories',
        method: 'get'
    })
}

//商品分类
export const goodsCate = function (params) {
    return request({
        url: '/goods/catelist',
        method: 'get',
        params
    })
}

//修改分类
export const goodsCateEdit = data => {
    return request({
        url: '/goods/editcate',
        method: 'post',
        data
    })
}

//添加商品
export const goodAdd = data => {
    return request({
        url: '/goods/add',
        method: 'post',
        data
    })
}
