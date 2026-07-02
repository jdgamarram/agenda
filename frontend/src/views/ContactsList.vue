<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useContactsStore } from '../stores/contacts.js'

const router = useRouter()
const store = useContactsStore()
const search = ref('')

const filteredContacts = computed(() => {
  if (!search.value) return store.contacts
  const q = search.value.toLowerCase()
  return store.contacts.filter(c => c.nombre.toLowerCase().includes(q))
})

function goToNew() {
  router.push('/contactos/nuevo')
}

function goToEdit(id) {
  router.push(`/contactos/${id}`)
}

async function handleDelete(id) {
  if (confirm('¿Eliminar este contacto?')) {
    await store.remove(id)
  }
}

onMounted(() => store.fetchAll())
</script>

<template>
  <div class="contacts-page">
    <div class="contacts-header">
      <h1>Contactos</h1>
      <button class="btn-primary" @click="goToNew">+ Nuevo</button>
    </div>

    <div class="search-bar">
      <input
        v-model="search"
        type="text"
        placeholder="Buscar contacto..."
        class="search-input"
      />
    </div>

    <div v-if="store.loading" class="loading">Cargando...</div>

    <div v-else-if="filteredContacts.length === 0" class="empty">
      No se encontraron contactos
    </div>

    <div v-else class="card-grid">
      <div
        v-for="contact in filteredContacts"
        :key="contact.id"
        class="contact-card"
        @click="goToEdit(contact.id)"
      >
        <div class="card-name">{{ contact.nombre }}</div>
        <div v-if="contact.telefonos?.length" class="card-detail">
          📞 {{ contact.telefonos.map(t => t.numero).join(', ') }}
        </div>
        <div v-if="contact.emails?.length" class="card-detail">
          ✉️ {{ contact.emails.map(e => e.email).join(', ') }}
        </div>
        <div v-if="contact.etiquetas?.length" class="card-tags">
          <span v-for="tag in contact.etiquetas" :key="tag.id" class="tag">{{ tag.nombre }}</span>
        </div>
        <button class="btn-delete" @click.stop="handleDelete(contact.id)">Eliminar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contacts-page {
  width: 100%;
}
.contacts-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.contacts-header h1 {
  margin: 0;
}
.btn-primary {
  padding: 0.5rem 1rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}
.search-bar {
  margin-bottom: 1rem;
}
.search-input {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}
.loading, .empty {
  text-align: center;
  color: #888;
  padding: 2rem;
}
.card-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}
.contact-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
  cursor: pointer;
  position: relative;
}
.contact-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
.card-name {
  font-weight: 600;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}
.card-detail {
  font-size: 0.85rem;
  color: #555;
  margin-top: 0.25rem;
}
.card-tags {
  margin-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}
.tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
}
.btn-delete {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: transparent;
  border: 1px solid #e74c3c;
  color: #e74c3c;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  cursor: pointer;
}
.btn-delete:hover {
  background: #e74c3c;
  color: white;
}
</style>
