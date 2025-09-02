<template>
  <div class="container">
    <el-form class="login">
      <h1 class="title">家庭收支管理系统</h1>
      <el-form-item>
        <el-input
          v-model="LoginForm.username"
          type="text"
          autocomplete="off"
          placeholder="请输入账号"
        />
      </el-form-item>
      <el-form-item>
        <el-input
          v-model="LoginForm.password"
          type="password"
          autocomplete="off"
          placeholder="请输入密码"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary"> 登录 </el-button>
        <el-button type="default"> 注册 </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";

const LoginForm = reactive({
  username: "",
  password: "",
});
</script>
<style lang="less">
.container {
  background-image: url("https://images.unsplash.com/photo-1755918910053-ece89a99661b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0Nnx8fGVufDB8fHx8fA%3D%3D");
  background-size: cover;
  height: 100%;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .login {
    width: 400px;
    background-color: #fff;
    padding: 20px;
    box-shadow: #fff 0px 0px 5px;
    border-radius: 20px;
    border: 1px solid #eaeaea;
    h1 {
      text-align: center;
      font-size: 22px;
      color: #505450;
      margin: 5px 0 20px;
    }
    :deep(.el-form-item__content) {
      justify-content: center;
      margin-top: 5px;
      .el-button {
        justify-content: center;
        width: 100%;
      }
    }
  }
}
</style>
