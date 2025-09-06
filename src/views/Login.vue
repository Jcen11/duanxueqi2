<template>
  <div class="container">
    <el-form class="login">
      <h1 class="title">家庭收支管理系统</h1>
      <el-form-item>
        <el-input
          v-model="LoginForm.phone"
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
        <el-button type="primary" @click="handleLogin"> 登录 </el-button>
        <el-button type="default"> 注册 </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { ElMessage } from "element-plus";
import { Login, getUserInfo } from "@/api/Login";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/User";
const userStore = useUserStore();
const router = useRouter();
const LoginForm = reactive({
  phone: "",
  password: "",
});

const handleLogin = async () => {
  try {
    let res = await Login(LoginForm);
    res = res.results;
    if (res) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("userPhone", LoginForm.phone);
      const userRes = await getUserInfo(LoginForm.phone);
      if (userRes) {
        userStore.userInfo = userRes.result;
        ElMessage.success("登录成功");

        router.push("/main");
      } else {
        ElMessage.error("获取用户信息失败");
      }
    } else {
      ElMessage.error(res.msg || "登录失败");
    }
  } catch (err) {
    console.error("登录出错:", err);
    ElMessage.error("服务器异常");
  }
};
</script>
<style lang="less" scoped>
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
      justify-content: space-between;
      .el-button {
        justify-content: center;
        width: 48%;
      }
    }
  }
}
</style>
