<template>
  <div>
    <h2 style="color: var(--accent-color); margin-bottom: 20px;">🏭 车间数字大屏 (SCADA Simulation)</h2>
    <el-row :gutter="20">
      <el-col :span="8" v-for="line in scadaData" :key="line.line_id">
        <el-card class="box-card">
          <template #header>
            <div style="display: flex; justify-content: space-between;">
              <span>{{ line.line_id }}</span>
              <el-tag :type="line.line_id === 'LINE-A' ? 'success' : 'info'">{{ line.line_id === 'LINE-A' ? 'Running' : 'Idle' }}</el-tag>
            </div>
          </template>
          <div style="text-align: center;">
            <div style="font-size: 36px; font-weight: bold; color: var(--accent-color);">{{ line.temperature }} ℃</div>
            <div style="font-size: 14px; color: #8892b0;">混合温度</div>
            <el-divider />
            <div style="display: flex; justify-content: space-around;">
              <div><div style="font-size: 20px;">{{ line.rpm }} rpm</div><div style="font-size: 12px; color: #8892b0;">搅拌速度</div></div>
              <div><div style="font-size: 20px;">{{ line.vacuum }} kPa</div><div style="font-size: 12px; color: #8892b0;">真空度</div></div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-card style="margin-top: 20px;">
      <template #header><span>⚠️ 实时报警记录</span></template>
      <el-empty description="当前无异常报警" image-size="80" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getScadaData } from '../api/mes'

const scadaData = ref([])
let timer = null

const fetchData = async () => {
  const res = await getScadaData()
  if (res.data.code === 200) scadaData.value = res.data.data
}

onMounted(() => { fetchData(); timer = setInterval(fetchData, 2000) })
onUnmounted(() => clearInterval(timer))
</script>