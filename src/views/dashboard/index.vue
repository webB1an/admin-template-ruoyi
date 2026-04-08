<template>
  <div class="app-container home">
    <el-row :gutter="20">
      <el-col :span="24">
        <h2>欢迎使用后台管理系统</h2>
      </el-col>
    </el-row>
  </div>
</template>

<script setup name="Index">
</script>

<style scoped lang="scss">
.home {
  min-height: calc(100vh - 84px);
  padding: 20px;

  h2 {
    color: #303133;
    font-weight: 500;
  }
}
</style>
