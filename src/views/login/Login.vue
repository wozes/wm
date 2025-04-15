<template>
<div class="el">
  <p class="show" v-show=login_n @click="show_tip">点击登录</p>
  <div class="form1" v-show=login_i>
<el-form ref="ruleForm" :model="ruleForm" status-icon :rules="rules" class="demo-ruleForm">
  <el-form-item label="账户" prop='account'>
    
    <el-input type="text" v-model="ruleForm.account" prefix-icon="el-icon-user-solid" ></el-input>
  </el-form-item>
  <el-form-item label="密码" prop='password' >
    <el-input :type="ch1" v-model="ruleForm.password" prefix-icon="el-icon-lock">
    <i @click="ch" slot="suffix" class="iconfont" :class="ch2?'icon-biyan':'icon-yanjing'"></i>
  </el-input>
  </el-form-item>
  <el-form-item class="login_sub">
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
    login_n:true,
    login_i:false,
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
  },
  show_tip(){
    this.login_n=false,
    this.login_i=true
  }

}
}
</script>

<style lang="less" scoped>
.el{
  width:100%;
  height: 100vh;
  background: url(../../imgs/login.jpg) no-repeat;
  background-size: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

}
.show{
  position: absolute;
  bottom: 50px;
  font-size:50px;
  color: #990099;
  border: none;
  border-radius: 15px;
  display: inline-block;
  padding: 10px;
  opacity: .6;
  transition: bottom 2s ease-in-out ;
}
.show:hover{
  box-shadow: 2px 2px 2px 1px rgba(0, 0, 0, 0.2);
  bottom: 90px;
  border: 0.5px solid #fff;
}
.form1{
  width: 400px;
  padding: 20px;
  background-color: #fff;
  opacity: .8;
  border-radius: 5px;
}

.login_sub{
  display: flex;
  justify-content: center;
}
.el-icon-user-solid{
  position: absolute;
  top: 30px;
 
}
</style>