import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios.js'

export const useAppointmentsStore = defineStore('appointments', () => {
  const appointments = ref([])
  const loading = ref(false)

  async function fetchAll(desde, hasta) {
    loading.value = true
    const params = {}
    if (desde) params.desde = desde
    if (hasta) params.hasta = hasta
    const res = await api.get('/appointments', { params })
    appointments.value = res.data
    loading.value = false
    return res.data
  }

  async function fetchOne(id) {
    const res = await api.get(`/appointments/${id}`)
    return res.data
  }

  async function create(data) {
    const res = await api.post('/appointments', data)
    return res.data
  }

  async function update(id, data) {
    const res = await api.put(`/appointments/${id}`, data)
    return res.data
  }

  async function remove(id) {
    await api.delete(`/appointments/${id}`)
    appointments.value = appointments.value.filter(a => a.id !== id)
  }

  return { appointments, loading, fetchAll, fetchOne, create, update, remove }
})
