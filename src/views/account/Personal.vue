<template>
  <div class="person">
    <!-- //卡片背景 -->
    <toptag :title="title">
      <p>管理员ID：{{ form.id }}</p>
      <el-divider></el-divider>
      <p>账号：{{ form.account }}</p>
      <el-divider></el-divider>
      <p>密码：{{ form.password }}</p>
      <el-divider></el-divider>
      <p>管理员用户组：{{ form.group }}</p>
      <el-divider></el-divider>
      <p>上传头像</p>
      <el-upload
        class="avatar-uploader"
        :action="BASE_URL+'/users/avatar_upload'"
        :show-file-list="false"
        :on-success="handleAvatarSuccess"
        :before-upload="beforeAvatarUpload"
      >
        <img v-if="imageUrl" :src="imageUrl" class="avatar" />
        <i v-else class="el-icon-plus avatar-uploader-icon"></i>
      </el-upload>
    </toptag>
  </div>
</template>

<script>
import toptag from "@/components/topTag.vue";
import {BASE_URL} from "@/config/index.js"
export default {
  components: {
    toptag,
  },
  data() {
      return {
        title:"个人中心",
        imageUrl: '',
        BASE_URL,
        form:{
          id:"01",
          account:"admin",
          password:"666",
          group:"超级管理员"
        }
      };
    },
    methods:{
      handleAvatarSuccess(response) {
        console.log(response);
        this.imageUrl = BASE_URL+response.imgUrl;
      },
      beforeAvatarUpload(file) {
        console.log(file);
        const styleList=["image/png","image/jpeg","image/jpg"];
        if(file.size>1024*1024){
          this.$message({
            type:"error",
            message:"文件过大"
          })
          return false;
        }
        if(!styleList.includes(file.type)){
          this.$message({
            type:"error",
            message:"样式错误"
          })
          return false;
        }
},
}
}
</script>

<style lang="less" scoped>
/deep/ .avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.avatar-uploader .el-upload:hover {
  border-color: #409eff;
}
.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}
.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
