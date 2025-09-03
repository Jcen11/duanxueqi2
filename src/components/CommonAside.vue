<template>
  <el-aside width="200px">
    <el-menu>
      <h1 class="mb-2">家庭收支管理系统</h1>
      <el-menu-item index="1">
        <span>首页</span>
      </el-menu-item>
      <el-menu-item index="2">
        <span>副页1</span>
      </el-menu-item>
      <el-menu-item index="3">
        <span>副页2</span>
      </el-menu-item>
      <el-menu-item index="4">
        <span>副页3</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>
<script></script>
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
