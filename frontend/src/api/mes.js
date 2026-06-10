import axios from 'axios'
// 生产环境和开发环境都使用 /api，依赖 Vite 代理(开发) 或 Express 托管(生产)
const request = axios.create({ baseURL: '/api' })

export const getMaterials = () => request.get('/materials')
export const getWorkOrders = () => request.get('/work-orders')
export const updateOrderStatus = (id, status) => request.put(`/work-orders/${id}/status`, { status })
export const getMaterialBalance = () => request.get('/material-balance')
export const getAuditTrail = () => request.get('/audit-trail')
export const getScadaData = () => request.get('/scada/realtime')