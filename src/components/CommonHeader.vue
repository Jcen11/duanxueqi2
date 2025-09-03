<template>
  <div class="header">
    <div class="r-content">
      <el-dropdown>
        <span class="el-dropdown-link">
          {{ userStore.userInfo.user.username }}</span
        >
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
import { useUserStore } from "@/store/User";
const userStore = useUserStore();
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
