<template>
  <div class="container">
    <div class="add">
      <el-button @click="dialogVisible = true" type="primary">
        添加收支情况
      </el-button>
    </div>

    <!-- 弹出表单 -->
    <el-dialog
      title="添加收支情况"
      v-model:visible="dialogVisible"
      width="500px"
      :before-close="handleClose"
    >
      <el-form :model="form" ref="formRef" label-width="100px">
        <el-form-item label="日期">
          <el-date-picker
            v-model="form.date"
            type="date"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="类型">
          <el-radio-group v-model="form.type">
            <el-radio label="收入">收入</el-radio>
            <el-radio label="支出">支出</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="金额">
          <el-input
            v-model="form.amount"
            type="number"
            placeholder="请输入金额"
          />
        </el-form-item>

        <el-form-item label="分组">
          <el-input v-model="form.category" placeholder="请输入分组" />
        </el-form-item>

        <el-form-item label="备注">
          <el-input v-model="form.description" placeholder="请输入备注" />
        </el-form-item>

        <el-form-item label="对象">
          <el-input v-model="form.object" placeholder="请输入对象" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <!-- <el-button type="primary" @click="submitForm">确定</el-button> -->
        <el-button type="primary">确定</el-button>
      </template>
    </el-dialog>
    <div class="situation">
      <el-table :data="tableData" style="width: 100%">
        <el-table-column prop="date" label="日期" width="180" />
        <el-table-column prop="type" label="类型" width="180" />
        <el-table-column prop="amount" label="金额" />
        <el-table-column prop="category" label="分组" />
        <el-table-column prop="description" label="备注" />
        <el-table-column prop="object" label="对象" />
        <el-table-column prop="username" label="成员" />
      </el-table>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted, computed } from "vue";
import { useUserStore } from "@/store/User";
import { getUserInfo } from "@/api/Login";

const userStore = useUserStore();
const dialogVisible = ref(false);
const form = ref({
  date: "",
  type: "收入",
  amount: 0,
  category: "",
  description: "",
  object: "",
  username: "建哲新", // 可以根据登录用户动态填
});
const handleClose = () => {
  dialogVisible.value = false;
  form.value = {
    date: "",
    type: "收入",
    amount: 0,
    category: "",
    description: "",
    object: "",
    username: "",
  };
};
const tableData = [
  {
    date: "2026-09-06",
    type: "收入",
    amount: 5000,
    category: "工资",
    description: "九月工资",
    object: "公司",
    username: "建哲新",
  },
  {
    date: "2026-09-05",
    type: "支出",
    amount: 120,
    category: "餐饮",
    description: "晚餐",
    object: "餐厅",
    username: "建哲新",
  },
  {
    date: "2026-09-04",
    type: "支出",
    amount: 300,
    category: "购物",
    description: "买衣服",
    object: "商场",
    username: "建哲新",
  },
];

// const tableData = computed(() => store.state.menuList);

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
<style lang="less" scoped>
.situation {
  margin-top: 10px;
}
</style>
