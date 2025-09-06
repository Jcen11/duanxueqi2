<template>
  <div class="header">
    <div class="r-content">
      <el-dropdown>
        <span class="el-dropdown-link">
          {{ userStore.userInfo.user.username }}
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>
<script setup>
import { onMounted } from "vue";
import { useUserStore } from "@/store/User";
import { getUserInfo } from "@/api/Login";

const userStore = useUserStore();

onMounted(async () => {
  // 如果用户信息不存在，尝试从localStorage获取token并重新获取用户信息
  if (!userStore.userInfo.user) {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const phone = localStorage.getItem("userPhone") || "";
        if (phone) {
          const userRes = await getUserInfo(phone);
          if (userRes && userRes.result) {
            userStore.userInfo = userRes.result;
          }
        }
      } catch (error) {
        console.error("获取用户信息失败:", error);
      }
    }
  }
});
</script>
<style scoped lang="less">
.header {
  .r-content {
    float: right;
    margin-top: 15px;
    margin-right: 10px;
    span {
      font-size: 20px;
      color: aliceblue;
    }
  }
}
</style>
