<template>
  <div>
    <h2 style="color: var(--accent-color); margin-bottom: 20px;">📑 电子批记录 (EBR) & 审计追踪</h2>
    <el-card>
      <template #header><span>🛡️ 系统操作审计日志 (21 CFR Part 11 Compliant)</span></template>
      <el-table :data="auditList" style="width: 100%">
        <el-table-column prop="created_at" label="时间戳" width="180" />
        <el-table-column prop="user_id" label="操作人" width="100" />
        <el-table-column prop="action" label="动作" width="120">
          <template #default="scope"><el-tag size="small">{{ scope.row.action }}</el-tag></template>
        </el-table-column>
        <el-table-column prop="target_type" label="对象类型" width="120" />
        <el-table-column prop="details" label="变更详情" />
      </el-table>
    </el-card>
    
    <el-card style="margin-top: 20px;">
      <template #header><span>🔍 批次追溯时间轴 (Batch: BATCH-001)</span></template>
      <el-timeline>
        <el-timeline-item timestamp="2026-06-09 08:00" placement="top">
          <el-card><h4>工单下发</h4><p>WO-20260609-001 开始执行, 操作员: EMP-001</p></el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-06-09 08:30" placement="top">
          <el-card><h4>配料称量</h4><p>完成 MAT-001, MAT-002 称量, 偏差率: +0.1%</p></el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="2026-06-09 10:00" placement="top">
          <el-card><h4>制膏完成</h4><p>中间品检验合格, QA签名: QA-Manager</p></el-card>
        </el-timeline-item>
      </el-timeline>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAuditTrail } from '../api/mes'

const auditList = ref([])
onMounted(async () => {
  const res = await getAuditTrail()
  if (res.data.code === 200) auditList.value = res.data.data
})
</script>