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
import { useUserStore } from "@/store/User";
const userStore = useUserStore();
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
