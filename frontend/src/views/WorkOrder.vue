<template>
  <div>
    <h2 style="color: var(--accent-color); margin-bottom: 20px;">📋 生产工单与排程 (APS)</h2>
    <el-table :data="orders" style="width: 100%" border>
      <el-table-column prop="wo_code" label="工单号" width="180" />
      <el-table-column prop="product_name" label="产品名称" />
      <el-table-column prop="plan_qty" label="计划产量(kg)" width="120" />
      <el-table-column prop="line_id" label="分配产线" width="100" />
      <el-table-column prop="status" label="状态" width="120">
        <template #default="scope">
          <el-tag :type="getStatusType(scope.row.status)">{{ scope.row.status }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150">
        <template #default="scope">
          <el-button size="small" v-if="scope.row.status === 'CREATED'" type="primary" @click="updateStatus(scope.row.id, 'IN_PROGRESS')">下发</el-button>
          <el-button size="small" v-if="scope.row.status === 'IN_PROGRESS'" type="success" @click="updateStatus(scope.row.id, 'COMPLETED')">完工</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getWorkOrders, updateOrderStatus } from '../api/mes'
import { ElMessage } from 'element-plus'
console.log('WorkOrder Component Loaded') // <--- 添加这行

const orders = ref([])
const fetchOrders = async () => {
  const res = await getWorkOrders()
  if (res.data.code === 200) orders.value = res.data.data
}
const updateStatus = async (id, status) => {
  await updateOrderStatus(id, status)
  ElMessage.success('操作成功')
  fetchOrders()
}
const getStatusType = (status) => {
  if (status === 'COMPLETED') return 'success'
  if (status === 'IN_PROGRESS') return 'warning'
  return 'info'
}
onMounted(fetchOrders)
</script>