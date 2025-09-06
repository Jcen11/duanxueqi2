<template>
  <div class="container">
    <el-container style="height: 100%">
      <CommonAside />
      <el-container>
        <el-header style="height: 50px; background-color: #434950">
          <CommonHeader />
        </el-header>
        <el-main style="background-color: white">
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import CommonAside from "@/components/CommonAside.vue";
import CommonHeader from "@/components/CommonHeader.vue";
import User from "@/views/User.vue";
</script>
<style lang="less" scoped>
.container {
  height: 100vh;
}
</style>
