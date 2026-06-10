<template>
  <div>
    <h2 style="color: var(--accent-color); margin-bottom: 20px;">⚖️ 物料平衡与损耗分析 (GMP Compliance)</h2>
    
    <!-- 汇总卡片 -->
    <el-row :gutter="20" style="margin-bottom: 20px;">
      <el-col :span="6"><el-card shadow="hover"><template #default><div style="font-size: 24px; color: var(--accent-color);">150</div><div style="color: #8892b0;">总投产批次</div></template></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><template #default><div style="font-size: 24px; color: var(--accent-color);">99.2%</div><div style="color: #8892b0;">平均平衡率</div></template></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><template #default><div style="font-size: 24px; color: var(--warning-color);">125.5 kg</div><div style="color: #8892b0;">总损耗量</div></template></el-card></el-col>
      <el-col :span="6"><el-card shadow="hover"><template #default><div style="font-size: 24px; color: var(--danger-color);">2</div><div style="color: #8892b0;">超差预警 (HOLD)</div></template></el-card></el-col>
    </el-row>

    <el-row :gutter="20">
      <el-col :span="16">
        <el-card>
          <template #header><span>📊 物料流向桑基图 (Sankey Diagram)</span></template>
          <div ref="chartRef" style="height: 400px;"></div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card style="height: 460px; overflow-y: auto;">
          <template #header><span>📋 平衡明细报表</span></template>
          <el-table :data="balanceList" style="width: 100%" size="small">
            <el-table-column prop="batch_no" label="批次" width="100" />
            <el-table-column prop="process_step" label="工序" width="80" />
            <el-table-column prop="balance_rate" label="平衡率">
              <template #default="scope">
                <span :style="{ color: scope.row.status === 'ALERT' ? 'var(--danger-color)' : 'var(--accent-color)' }">
                  {{ scope.row.balance_rate }}%
                </span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态">
              <template #default="scope">
                <el-tag :type="scope.row.status === 'ALERT' ? 'danger' : 'success'">{{ scope.row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { getMaterialBalance } from '../api/mes'
import * as echarts from 'echarts'

const balanceList = ref([])
const chartRef = ref(null)
let myChart = null

const fetchData = async () => {
  try {
    const res = await getMaterialBalance()
    if (res.data.code === 200) {
      balanceList.value = res.data.data.list
      // 确保 DOM 更新后再初始化图表
      nextTick(() => {
        initChart(res.data.data.sankey)
      })
    }
  } catch (error) {
    console.error('Failed to fetch material balance:', error)
  }
}

const initChart = (data) => {
  if (!chartRef.value) return
  if (myChart) myChart.dispose() // 销毁旧实例
  
  myChart = echarts.init(chartRef.value)
  const option = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', triggerOn: 'mousemove' },
    series: {
      type: 'sankey',
      layout: 'none',
      emphasis: { focus: 'adjacency' },
      data: data.nodes,
      links: data.links,
      itemStyle: { color: '#64FFDA', borderColor: '#64FFDA' },
      lineStyle: { color: 'gradient', curveness: 0.5 }
    }
  }
  myChart.setOption(option)
}

onMounted(() => {
  fetchData()
})
</script>