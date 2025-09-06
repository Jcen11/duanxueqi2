<template>
  <el-aside width="200px">
    <el-menu>
      <h1 class="mb-2">家庭收支管理系统</h1>
      <el-menu-item
        v-for="item in menu"
        :key="item.path"
        :index="item.path"
        :class="{ active: activePath === item.path }"
        @click="handleMenu(item)"
      >
        <span>{{ item.label }}</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>
<script setup>
import { useRouter, useRoute } from "vue-router";
import { ref, computed } from "vue";
const menu = [
  {
    path: "/financial",
    name: "financial",
    label: "收支统计",
  },
  {
    path: "/family",
    name: "family",
    label: "家庭管理",
  },
];
const route = useRoute();
const router = useRouter();
const activePath = ref(route.path);
const handleMenu = (item) => {
  router.push(item.path);
  activePath.value = item.path; // 点击菜单时更新高亮
};
</script>
<style scoped lang="less">
.el-menu {
  border-right: none;
  background-color: #545c64;
  height: 100%;
  color: #fff;

  .el-sub-menu .el-menu-item {
    background-color: #545c64;
  }

  h1 {
    text-align: center;
    line-height: 60px;
  }

  .icons {
    height: 18px;
    width: 18px;
    color: #fff;
    margin-right: 5px;
  }

  span {
    color: #fff;
  }
  .el-menu-item.active {
    background-color: #4e4e4e;
  }

  .el-sub-menu .el-menu-item.active {
    background-color: #4e4e4e;
  }
}
</style>
