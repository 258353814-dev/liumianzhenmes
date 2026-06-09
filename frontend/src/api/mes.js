import axios from 'axios'
const request = axios.create({ baseURL: '/api' })

export const getMaterials = () => request.get('/materials')
export const getWorkOrders = () => request.get('/work-orders')
export const updateOrderStatus = (id, status) => request.put(`/work-orders/${id}/status`, { status })
export const getMaterialBalance = () => request.get('/material-balance')
export const getAuditTrail = () => request.get('/audit-trail')
export const getScadaData = () => request.get('/scada/realtime')