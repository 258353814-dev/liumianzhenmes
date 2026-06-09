const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'mes_liangmianzhen_full.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

const initDB = () => {
  // 1. 物料主数据
  db.exec(`CREATE TABLE IF NOT EXISTS md_material (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    category TEXT,
    unit TEXT DEFAULT 'kg',
    is_core BOOLEAN DEFAULT 0,
    shelf_life_days INTEGER
  )`);

  // 2. 生产工单
  db.exec(`CREATE TABLE IF NOT EXISTS pd_work_order (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    wo_code TEXT UNIQUE NOT NULL,
    product_name TEXT NOT NULL,
    plan_qty REAL NOT NULL,
    actual_qty REAL DEFAULT 0,
    status TEXT DEFAULT 'CREATED',
    line_id TEXT,
    start_time DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 3. 物料平衡记录 (核心合规表)
  db.exec(`CREATE TABLE IF NOT EXISTS pd_material_balance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    batch_no TEXT NOT NULL,
    wo_code TEXT NOT NULL,
    process_step TEXT NOT NULL,
    material_code TEXT NOT NULL,
    theoretical_input REAL NOT NULL,
    actual_input REAL NOT NULL,
    theoretical_output REAL NOT NULL,
    actual_output REAL NOT NULL,
    balance_rate REAL GENERATED ALWAYS AS (CASE WHEN theoretical_output > 0 THEN (actual_output / theoretical_output) * 100 ELSE 0 END) STORED,
    status TEXT DEFAULT 'PASS',
    ncr_id TEXT,
    calculated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 4. 审计追踪 (Audit Trail)
  db.exec(`CREATE TABLE IF NOT EXISTS sys_audit_trail (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    user_id TEXT NOT NULL,
    target_type TEXT,
    target_id TEXT,
    details TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 5. 实时工艺参数 (模拟 SCADA)
  db.exec(`CREATE TABLE IF NOT EXISTS scada_telemetry (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    line_id TEXT NOT NULL,
    temperature REAL,
    rpm REAL,
    vacuum REAL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // --- 种子数据 ---
  const matCount = db.prepare('SELECT COUNT(*) as c FROM md_material').get().c;
  if (matCount === 0) {
    const stmt = db.prepare('INSERT INTO md_material (code, name, category, is_core, shelf_life_days) VALUES (?, ?, ?, ?, ?)');
    stmt.run('MAT-001', '水合硅石', '摩擦剂', 0, 730);
    stmt.run('MAT-002', '山梨糖醇', '保湿剂', 0, 365);
    stmt.run('MAT-003', '薄荷香精', '香精', 1, 180); // 核心保密
    stmt.run('MAT-004', '单氟磷酸钠', '氟化物', 1, 730); // 核心保密
  }

  const woCount = db.prepare('SELECT COUNT(*) as c FROM pd_work_order').get().c;
  if (woCount === 0) {
    const stmt = db.prepare('INSERT INTO pd_work_order (wo_code, product_name, plan_qty, status, line_id) VALUES (?, ?, ?, ?, ?)');
    stmt.run('WO-20260609-001', '两面针中药牙膏 120g', 5000, 'IN_PROGRESS', 'LINE-A');
    stmt.run('WO-20260609-002', '两面针儿童草莓味 60g', 3000, 'CREATED', 'LINE-B');
  }

  const balCount = db.prepare('SELECT COUNT(*) as c FROM pd_material_balance').get().c;
  if (balCount === 0) {
    const stmt = db.prepare(`INSERT INTO pd_material_balance 
      (batch_no, wo_code, process_step, material_code, theoretical_input, actual_input, theoretical_output, actual_output, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    // 正常批次
    stmt.run('BATCH-001', 'WO-20260609-001', 'MAIN_MIXING', 'MAT-001', 1000, 1000, 990, 988, 'PASS');
    // 超差批次 (Alert)
    stmt.run('BATCH-002', 'WO-20260609-001', 'FILLING', 'MAT-002', 500, 500, 495, 480, 'ALERT');
  }

  const scadaCount = db.prepare('SELECT COUNT(*) as c FROM scada_telemetry').get().c;
  if (scadaCount === 0) {
    const stmt = db.prepare('INSERT INTO scada_telemetry (line_id, temperature, rpm, vacuum) VALUES (?, ?, ?, ?)');
    stmt.run('LINE-A', 45.2, 1200, -95.5);
    stmt.run('LINE-B', 22.0, 0, 0);
  }
};

module.exports = { db, initDB };