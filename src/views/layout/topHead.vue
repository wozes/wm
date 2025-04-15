<template>
  <div class="tophead">
    <el-header class="bread">
      <el-breadcrumb separator-class="el-icon-arrow-right">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>活动管理</el-breadcrumb-item>
        <el-breadcrumb-item>活动列表</el-breadcrumb-item>
        <el-breadcrumb-item>活动详情</el-breadcrumb-item>
      </el-breadcrumb>
      <el-dropdown class="info" @command="handleCommand">
        <span class="el-dropdown-link">
          你好，{{name}}！<i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown" class="text2">
          <router-link to="/personal"><el-dropdown-item command="a">个人中心</el-dropdown-item></router-link>
          <router-link to="login"><el-dropdown-item command="b">退出登录</el-dropdown-item></router-link>
        </el-dropdown-menu>
        <img src="../../imgs/new.jpg" class="user">
      </el-dropdown>
    </el-header>
  </div>
</template>
<script>
export default {
  data(){
    return{}
  },
  props:{
      name:''
    },
 methods: {
      handleCommand(command) {
        console.log(command)
      }
    }

};
</script>

<style lang="less" scoped>
.tophead{
  width: 100%;
  padding: 0 100px;
}
a{
  text-decoration:none;
}
.bread {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #EBEEF5;

  .el-dropdown-link {
    cursor: pointer;
    color: #409EFF;
  }
  .el-icon-arrow-down {
    font-size: 12px;
  }
  .info{
    display: flex;
    justify-content: center;
    align-items: center;
    .user{
      width: 50px;
      height: 50px;
      border-radius:50% ;
    }
  }
}
</style>
