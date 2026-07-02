import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios.js'

export const useContactsStore = defineStore('contacts', () => {
  const contacts = ref([])
  const loading = ref(false)

  async function fetchAll(q) {
    loading.value = true
    const params = q ? { q } : {}
    const res = await api.get('/contacts', { params })
    contacts.value = res.data
    loading.value = false
    return res.data
  }

  async function fetchOne(id) {
    const res = await api.get(`/contacts/${id}`)
    return res.data
  }

  async function create(data) {
    const res = await api.post('/contacts', data)
    return res.data
  }

  async function update(id, data) {
    const res = await api.put(`/contacts/${id}`, data)
    return res.data
  }

  async function remove(id) {
    await api.delete(`/contacts/${id}`)
    contacts.value = contacts.value.filter(c => c.id !== id)
  }

  return { contacts, loading, fetchAll, fetchOne, create, update, remove }
})
