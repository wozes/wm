<template>
  <div class="bg">
    <el-row class="tac">
      <el-col>
        <h5 class="biaoti"><i class="iconfont icon-diancan tubiao1"></i>外卖商家中心</h5>
        <el-menu
          class="el-menu-vertical-demo"
          @open="handleOpen"
          @close="handleClose"
          background-color="#304156"
          text-color="#fff"
          active-text-color="skyblue"
          router
        >
          <el-menu-item index="/home">
            <i class="iconfont icon-fangzi tubiao"></i>
            <span slot="title">后台首页</span>
          </el-menu-item>
          <el-menu-item index="/OrderEdit">
            <i class="icon-dingdan iconfont tubiao"></i>
            <span slot="title">订单管理</span>
          </el-menu-item>
          <el-submenu index="/Shop">
            <template slot="title">
              <i class="icon-31quanbushangpin iconfont tubiao"></i>
              <span slot="title">商品管理</span>
            </template>
              <el-menu-item index="/GoodList">商品列表</el-menu-item>
              <el-menu-item index="/GoodAdd">商品添加</el-menu-item>
              <el-menu-item index="/GoodCate">商品分类</el-menu-item>
          </el-submenu>
          <el-menu-item index="/Shop">
            <i class="icon-dianpu iconfont tubiao"></i>
            <span slot="title">店铺管理</span>
          </el-menu-item>
          <el-submenu index="/account">
            <template slot="title">
              <i class="icon-zhanghaozhongxinzhanghaoguanli iconfont tubiao"></i>
              <span slot="title">账号管理</span>
            </template>
              <el-menu-item index="/accountList">账号列表</el-menu-item>
              <el-menu-item index="/AccountAdd">添加账号</el-menu-item>
              <el-menu-item index="/password">修改密码</el-menu-item>
          </el-submenu>
          <el-submenu index="/Total">
            <template slot="title">
              <i class="icon-tongjifenxi-changguitongji iconfont tubiao"></i>
              <span slot="title">销售统计</span>
            </template>
              <el-menu-item index="/GoodsTotal">商品统计</el-menu-item>
              <el-menu-item index="/OrdersTotal">订单统计</el-menu-item>
          </el-submenu>
        </el-menu>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
   data() {
      return {
        
      };
    },
   methods: {
      handleOpen(key, keyPath) {
        //console.log(key, keyPath);
      },
      handleClose(key, keyPath) {
        //console.log(key, keyPath);
      }
    }
};
</script>
<style lang="less" scoped>
.bg {
  height: 100%;
  background-color: #304156;
  .biaoti{
    width: 100%;
    height: 40px;
    text-align: center;
    font-size: 20px;
    color: white;
    line-height: 40px;
  }
  .tubiao1{
    display: inline-block;
    height: 30px;
    width: 30px;
    border-radius:100% ;
    text-align: center;
    line-height: 30px;
    margin-right:5px ;
    background-color: blue;
  }
  .el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
    border: none;
    .tubiao{
      padding-right: 10px;
    }
  }
}
</style>
