<template>
  <div>
    <h2 style="color: var(--accent-color); margin-bottom: 20px;">📦 基础数据管理 (配方脱敏模拟)</h2>
    <el-table :data="materials" style="width: 100%" border stripe>
      <el-table-column prop="code" label="物料编码" width="150" />
      <el-table-column prop="name" label="物料名称" />
      <el-table-column prop="category" label="分类" width="120" />
      <el-table-column prop="is_core" label="核心保密" width="100">
        <template #default="scope">
          <el-tag v-if="scope.row.is_core" type="danger">是</el-tag>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="配方用量模拟" width="200">
        <template #default="scope">
          <span v-if="scope.row.is_core">*** (点击解密)</span>
          <span v-else>15.00 %</span>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getMaterials } from '../api/mes'

const materials = ref([])
onMounted(async () => {
  const res = await getMaterials()
  if (res.data.code === 200) materials.value = res.data.data
})
</script>