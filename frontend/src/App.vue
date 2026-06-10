<template>
  <el-container style="height: 100%">
    <el-aside width="220px">
      <div style="height: 60px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: var(--accent-color); font-size: 18px; border-bottom: 1px solid #233554;">
        🦷 两面针 MES
      </div>
      <el-menu default-active="1" @select="handleMenuSelect">
        <el-menu-item index="1">
          <el-icon><Monitor /></el-icon><span>车间监控大屏</span>
        </el-menu-item>
        <el-menu-item index="2">
          <el-icon><List /></el-icon><span>生产工单与排程</span>
        </el-menu-item>
        <el-menu-item index="3">
          <el-icon><TrendCharts /></el-icon><span>物料平衡与损耗</span>
        </el-menu-item>
        <el-menu-item index="4">
          <el-icon><Document /></el-icon><span>电子批记录 (EBR)</span>
        </el-menu-item>
        <el-menu-item index="5">
          <el-icon><Box /></el-icon><span>基础数据管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-main>
      <!-- 关键：确保 currentView 有默认值，且组件存在 -->
      <component :is="currentView" />
    </el-main>
  </el-container>
</template>

<script setup>
import { shallowRef, markRaw } from 'vue'
import Dashboard from './views/Dashboard.vue'
import WorkOrder from './views/WorkOrder.vue'
import MaterialBalance from './views/MaterialBalance.vue'
import EBR from './views/EBR.vue'
import MasterData from './views/MasterData.vue'

// 使用 markRaw 可以避免 Vue 对大型组件对象进行不必要的深度响应式转换，提高性能
const views = {
  '1': markRaw(Dashboard),
  '2': markRaw(WorkOrder),
  '3': markRaw(MaterialBalance),
  '4': markRaw(EBR),
  '5': markRaw(MasterData)
}

const currentView = shallowRef(views['1'])

// 处理菜单点击
const handleMenuSelect = (index) => {
  console.log('Switching to view:', index) // 调试日志
  if (views[index]) {
    currentView.value = views[index]
  } else {
    console.error('View not found for index:', index)
  }
}
</script>