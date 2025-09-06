<template>
  <div class="userCard">
    <el-card style="max-width: 400px" class="card">
      <template #header>
        <div class="card-header">
          <span>{{ userStore.userInfo.user?.username }}</span>
        </div>
      </template>

      <p class="text item">ID: {{ userStore.userInfo.user?.ID }}</p>
      <p class="text item">手机号: {{ userStore.userInfo.user?.phone }}</p>
      <p class="text item">
        创建时间: {{ userStore.userInfo.user?.CreatedAt }}
      </p>
      <p class="text item">
        更新时间: {{ userStore.userInfo.user?.UpdatedAt }}
      </p>

      <template #footer>
        <span v-if="userStore.userInfo.user?.families"
          >家庭: {{ userStore.userInfo.user.families }}</span
        >
        <span v-else>暂无家庭信息</span>
      </template>
    </el-card>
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
        // 这里需要根据实际情况获取用户手机号，可能需要从token中解析或存储
        // 暂时使用一个默认值，实际项目中应该从token或其他地方获取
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

console.log(userStore.userInfo);
</script>

<style lang="less" scoped>
.userCard {
  .card {
    border-radius: 20px;
    .card-header {
      font-size: 18px;
      font-weight: bold;
      color: #409eff;
    }
    .item {
      line-height: 30px;
    }
  }
}
</style>
