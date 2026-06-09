const express = require('express');
const cors = require('cors');
const { db, initDB } = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
initDB();

// --- API: 基础数据 ---
app.get('/api/materials', (req, res) => {
  const list = db.prepare('SELECT * FROM md_material').all();
  res.json({ code: 200, data: list });
});

// --- API: 工单管理 ---
app.get('/api/work-orders', (req, res) => {
  const list = db.prepare('SELECT * FROM pd_work_order ORDER BY created_at DESC').all();
  res.json({ code: 200, data: list });
});

app.put('/api/work-orders/:id/status', (req, res) => {
  const { status } = req.body;
  const { id } = req.params;
  db.prepare('UPDATE pd_work_order SET status = ? WHERE id = ?').run(status, id);
  
  // 记录审计日志
  db.prepare('INSERT INTO sys_audit_trail (action, user_id, target_type, target_id, details) VALUES (?, ?, ?, ?, ?)')
    .run('UPDATE_STATUS', 'ADMIN', 'WORK_ORDER', id, `Status changed to ${status}`);
    
  res.json({ code: 200, message: 'OK' });
});

// --- API: 物料平衡 (含桑基图数据构造) ---
app.get('/api/material-balance', (req, res) => {
  const list = db.prepare('SELECT * FROM pd_material_balance ORDER BY calculated_at DESC').all();
  
  // 构造桑基图数据: 投入 -> 工序 -> 产出/损耗
  const nodes = [
    { name: '原料投入' },
    { name: '制膏工序' },
    { name: '灌装工序' },
    { name: '合格成品' },
    { name: '工艺损耗' },
    { name: '不合格品' }
  ];
  
  const links = [
    { source: '原料投入', target: '制膏工序', value: 1000 },
    { source: '制膏工序', target: '灌装工序', value: 980 },
    { source: '制膏工序', target: '工艺损耗', value: 20 },
    { source: '灌装工序', target: '合格成品', value: 950 },
    { source: '灌装工序', target: '不合格品', value: 10 },
    { source: '灌装工序', target: '工艺损耗', value: 20 }
  ];

  res.json({ code: 200, data: { list, sankey: { nodes, links } } });
});

// --- API: 审计追踪 ---
app.get('/api/audit-trail', (req, res) => {
  const list = db.prepare('SELECT * FROM sys_audit_trail ORDER BY created_at DESC LIMIT 50').all();
  res.json({ code: 200, data: list });
});

// --- API: 模拟 SCADA 实时数据 ---
app.get('/api/scada/realtime', (req, res) => {
  const lines = db.prepare('SELECT * FROM scada_telemetry').all();
  // 模拟波动
  const mockData = lines.map(l => ({
    ...l,
    temperature: l.line_id === 'LINE-A' ? (45 + Math.random() * 2 - 1).toFixed(1) : l.temperature,
    rpm: l.line_id === 'LINE-A' ? Math.floor(1200 + Math.random() * 50 - 25) : l.rpm,
    vacuum: l.line_id === 'LINE-A' ? (-95 + Math.random() * 2 - 1).toFixed(1) : l.vacuum
  }));
  res.json({ code: 200, data: mockData });
});

app.listen(PORT, () => {
  console.log(`MES Backend running on http://localhost:${PORT}`);
});