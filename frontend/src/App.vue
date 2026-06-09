<template>
  <el-container style="height: 100%">
    <el-aside width="220px">
      <div style="height: 60px; display: flex; align-items: center; justify-content: center; font-weight: bold; color: var(--accent-color); font-size: 18px; border-bottom: 1px solid #233554;">
        🦷 两面针 MES
      </div>
      <el-menu default-active="1">
        <el-menu-item index="1" @click="currentView = 'Dashboard'">
          <el-icon><Monitor /></el-icon><span>车间监控大屏</span>
        </el-menu-item>
        <el-menu-item index="2" @click="currentView = 'WorkOrder'">
          <el-icon><List /></el-icon><span>生产工单与排程</span>
        </el-menu-item>
        <el-menu-item index="3" @click="currentView = 'MaterialBalance'">
          <el-icon><TrendCharts /></el-icon><span>物料平衡与损耗</span>
        </el-menu-item>
        <el-menu-item index="4" @click="currentView = 'EBR'">
          <el-icon><Document /></el-icon><span>电子批记录 (EBR)</span>
        </el-menu-item>
        <el-menu-item index="5" @click="currentView = 'MasterData'">
          <el-icon><Box /></el-icon><span>基础数据管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-main>
      <component :is="currentView" />
    </el-main>
  </el-container>
</template>

<script setup>
import { shallowRef } from 'vue'
import Dashboard from './views/Dashboard.vue'
import WorkOrder from './views/WorkOrder.vue'
import MaterialBalance from './views/MaterialBalance.vue'
import EBR from './views/EBR.vue'
import MasterData from './views/MasterData.vue'

const currentView = shallowRef(Dashboard)
</script>