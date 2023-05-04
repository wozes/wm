<template>
  <top-tag title="添加账号">
    <el-form :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
  <el-form-item label="账号" prop="account">
    <el-input type="text" v-model="ruleForm.account" autocomplete="off"></el-input>
  </el-form-item>
  <el-form-item label="密码" prop="password">
    <el-input type="password" v-model="ruleForm.password" autocomplete="off"></el-input>
  </el-form-item>
  <el-form-item label="用户组" prop="userGroup">
    <el-select v-model="ruleForm.userGroup" placeholder="请选择用户组">
      <el-option label="超级管理员" value="owner"></el-option>
      <el-option label="普通管理员" value="guest"></el-option>
    </el-select>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="submitForm()">提交</el-button>
    <el-button @click="resetForm()">重置</el-button>
  </el-form-item>
</el-form>
  </top-tag>
</template>

<script>
import TopTag from "@/components/topTag.vue";
export default {
  components: {
    TopTag,
  },
  data(){
    return {
      ruleForm:{
        account: "",
        password: "",
        userGroup:""
      },
      rules: {
        account: 
          {
            validator: this.checkAccount,
            trigger: "blur",
            require: "true",
          },
        password: 
          {
            validator: this.checkPass,
            trigger: "blur",
            require: "true",
          },
          userGroup:{
            require: "true",
            trigger:"change",
            message:"用户组"
          }
      }
    };
  },
  methods: {
    submitForm() {
      this.$refs.ruleForm.validate((ok)=>{
        if(ok){
          console.log(this.ruleForm)
        }
      })
    },
    resetForm() {
      this.$refs.ruleForm.resetFields()
    },
    checkAccount(rule, value, callback) {
      if (!value) {
        callback(new Error("账号不能为空值"));
      } else if (value.length < 3) {
        callback(new Error("账号长度不能小于3"));
      } else if (value.length > 10) {
        callback(new Error("账号长度不能大于10"));
      }else{
        callback()
      }
    },
    checkPass(rule, value,callback) {
      if (!value) {
        callback(new Error("密码不能为空值"));
      } else if (value.length < 3) {
        callback(new Error("密码长度不能小于6"));
      } else if (value.length > 10) {
        callback(new Error("密码长度不能大于20"));
      }
    },
  },
};
</script>

<style lang="less" scoped>

/deep/ .el-input__inner {
  width: 197px;
}
</style>
