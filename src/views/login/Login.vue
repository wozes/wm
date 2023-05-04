<template>
<div class="el">
  <div class="form1">
<el-form ref="ruleForm" :model="ruleForm" status-icon :rules="rules" class="demo-ruleForm">
  <el-form-item label="账户" prop='account'>
    
    <el-input type="text" v-model="ruleForm.account" prefix-icon="el-icon-user-solid" ></el-input>
  </el-form-item>
  <el-form-item label="密码" prop='password' >
    <el-input :type="ch1" v-model="ruleForm.password" prefix-icon="el-icon-lock">
    <i @click="ch" slot="suffix" class="iconfont" :class="ch2?'icon-biyan':'icon-yanjing'"></i>
  </el-input>
  </el-form-item>
  <el-form-item>
    <el-button type="primary" @click="submit">登录</el-button>
  </el-form-item>
</el-form>
</div>
</div>
</template>


<script>
import {login} from '@/api/user'
export default {
data(){
  return{
    ch2:true,
    ch1:'password',
    name:'',
    ruleForm:{
      account:"",
      password:"",
      ch1:true
    },
    rules:{
      account: [
            { required: true, message: '请输入账号', trigger: 'blur' },
  
          ],
          password: [
            { required: true, message: '请输入密码', trigger: 'blur' },
           
          ],
    
  }}
},methods:{
  submit(){
      //表单验证
      this.$refs.ruleForm.validate((ok)=>{
        if(ok){
          login(this.ruleForm).then((res)=>{
            if(res.data.code===0){
              //登录成功
              this.$message({
                type:"success",
                message:res.data.msg,
              });
              localStorage.setItem("token",res.data.token);
              this.$router.push("/home");
            }else{
              //登录失败
              this.$message({
                type:"error",
                message:res.data.msg
              })
            }
          })
        }
      })
  },
  ch(){
    if(this.ch1==='password'){
      this.ch1='text'
      this.ch2=false
    }else{
      this.ch1='password'
      this.ch2=true
    }
  }

}
}
</script>

<style lang="less" scoped>
.el{
  width:100%;
  height: 100vh;
  background-color:#2d3c4b;
  display: flex;
  justify-content: center;
  align-items: center;

}
.form1{
  width: 400px;
}
.el-icon-user-solid{
  position: absolute;
  top: 30px;
 
}
</style>