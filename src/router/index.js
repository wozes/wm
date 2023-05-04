import Vue from 'vue'
import VueRouter from 'vue-router'
import Account from '@/views/account/AccountList.vue'
import Login from '@/views/login/Login.vue'
import Goods from '@/views/goods/GoodList.vue'
import Orders from '@/views/order/OrderList.vue'
import Shop from '@/views/shop/Shop.vue'
import GoodTotal from '@/views/total/Goodtotal.vue'
import OrderTotal from '@/views/total/OrderTotal.vue'

Vue.use(VueRouter)

const routes = [
  {
    //登录页面
    path:"/login",
    component:Login
  },
  {
    //导航页面
    path:"/layout",
    component:()=>import('@/views/layout/Layout.vue'),
    children:[
    {
      //产品首页
      path:"/home",
      component:()=>import('@/views/home/Home.vue')
    },
    {
      //账户
      path:"/account",
      component:Account
    },
    {
      //添加账户
      path:"/AccountAdd",
      component:()=>import('@/views/account/AccountAdd')
    },
    {
      //修改密码
      path:"/password",
      component:()=>import('@/views/account/ModifyPassword')
    },
    {
      //用户列表
      path:"/accountList",
      component:()=>import('@/views/account/AccountList')
    },
    {
      //个人中心
      path:"/personal",
      component:()=>import('@/views/account/Personal')
    },
    {
      //货物添加
      path:"/GoodAdd",
      component:()=>import('@/views/goods/GoodAdd')
    },
    {
      //产品订单
      path:"/GoodCate",
      component:()=>import('@/views/goods/GoodCate')
    },
    {
      //产品列表
      path:"/GoodList",
      component:Goods
    },
    {
      //订单编辑
      path:"/OrderEdit",
      component:()=>import('@/views/order/OrderEdit')
    },
    {
      //订单列表
      path:"/OrderList",
      component:Orders
    },
    {
      //商城
      path:"/Shop",
      component:Shop
    },
    {
      //产品总计
      path:"/GoodsTotal",
      component:GoodTotal
    },
    {
      //订单总计
      path:"/OrdersTotal",
      component:OrderTotal
    },
  ]
  },
  
]

const router = new VueRouter({
  routes
})

export default router

