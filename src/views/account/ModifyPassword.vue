<template>
  <top-tag title="添加账号">
    <el-form :model="ruleForm" status-icon :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
  <el-form-item label="旧密码" prop="oldpass">
    <el-input type="password" v-model="ruleForm.oldpass" autocomplete="off"></el-input>
  </el-form-item>
  <el-form-item label="新密码" prop="newpass">
    <el-input type="password" v-model="ruleForm.newpass" autocomplete="off"></el-input>
  </el-form-item>
  <el-form-item label="确认新密码" prop="againpass">
    <el-input type="password" v-model="ruleForm.againpass" autocomplete="off"></el-input>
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
        oldpass: "",
        newpass: "",
        againpass:""
      },
      rules: {
        oldpass: 
          {
            validator: this.oldpassword,
            trigger: "blur",
            require: "true",
          },
          newpass: 
          {
            validator: this.newpassword,
            trigger: "blur",
            require: "true",
          },
          againpass:{
            require: "true",
            trigger:"blur",
            validator: this.againpassword,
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
    oldpassword(rule, value, callback) {
      if (!value) {
        callback(new Error("密码不能为空值"));
      } else if (value.length < 3) {
        callback(new Error("密码长度不能小于6"));
      } else if (value.length > 10) {
        callback(new Error("密码长度不能大于20"));
      }else{
        callback()
      }
    },
    newpassword(rule, value,callback) {
      if (!value) {
        callback(new Error("密码不能为空值"));
      } else if (value.length < 3) {
        callback(new Error("密码长度不能小于6"));
      } else if (value.length > 10) {
        callback(new Error("密码长度不能大于20"));
      }else if(this.ruleForm.oldpass==this.ruleForm.newpass){
        callback(new Error("新旧密码必须不一样"))
      }else{
        callback()
      }
    },
    againpassword(rule, value,callback) {
      if(this.ruleForm.newpass!=this.ruleForm.againpass){
        callback(new Error("请再次输入新密码"));
      }else{
        callback()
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
