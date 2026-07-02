<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppointmentsStore } from '../stores/appointments.js'
import { useContactsStore } from '../stores/contacts.js'
import api from '../api/axios.js'

const router = useRouter()
const route = useRoute()
const store = useAppointmentsStore()
const contactsStore = useContactsStore()

const isEdit = !!route.params.id
const titulo = ref('')
const fecha = ref('')
const hora = ref('')
const duracion = ref(60)
const notas = ref('')
const selectedContacts = ref([])
const allContacts = ref([])
const error = ref('')
const loading = ref(false)

onMounted(async () => {
  try {
    const res = await api.get('/contacts')
    allContacts.value = res.data
  } catch {
    // ignore
  }

  if (isEdit) {
    try {
      const cita = await store.fetchOne(route.params.id)
      titulo.value = cita.titulo
      fecha.value = cita.fecha
      hora.value = cita.hora
      duracion.value = cita.duracion
      notas.value = cita.notas || ''
      selectedContacts.value = cita.contactos?.map(c => c.id) || []
    } catch {
      error.value = 'Error al cargar la cita'
    }
  } else {
    // Default to today
    const today = new Date()
    fecha.value = today.toISOString().split('T')[0]
    hora.value = `${String(today.getHours()).padStart(2, '0')}:${String(today.getMinutes()).padStart(2, '0')}`
  }
})

function toggleContact(contactId) {
  const idx = selectedContacts.value.indexOf(contactId)
  if (idx === -1) {
    selectedContacts.value.push(contactId)
  } else {
    selectedContacts.value.splice(idx, 1)
  }
}

async function handleSubmit() {
  if (!titulo.value.trim()) {
    error.value = 'El título es requerido'
    return
  }
  if (!fecha.value || !hora.value) {
    error.value = 'Fecha y hora son requeridas'
    return
  }
  error.value = ''
  loading.value = true

  const data = {
    titulo: titulo.value.trim(),
    fecha: fecha.value,
    hora: hora.value,
    duracion: duracion.value,
    notas: notas.value || null,
    contactos: selectedContacts.value
  }

  try {
    if (isEdit) {
      await store.update(route.params.id, data)
    } else {
      await store.create(data)
    }
    router.push('/citas')
  } catch (e) {
    error.value = e.response?.data?.error || 'Error al guardar'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="form-page">
    <h1>{{ isEdit ? 'Editar cita' : 'Nueva cita' }}</h1>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="field">
        <label>Título *</label>
        <input v-model="titulo" type="text" placeholder="Título de la cita" />
      </div>

      <div class="field-row">
        <div class="field">
          <label>Fecha *</label>
          <input v-model="fecha" type="date" />
        </div>
        <div class="field">
          <label>Hora *</label>
          <input v-model="hora" type="time" />
        </div>
        <div class="field">
          <label>Duración (min)</label>
          <input v-model.number="duracion" type="number" min="5" step="5" />
        </div>
      </div>

      <div class="field">
        <label>Notas</label>
        <textarea v-model="notas" placeholder="Notas opcionales" rows="3"></textarea>
      </div>

      <div class="field">
        <label>Contactos asociados</label>
        <div class="contact-list">
          <div
            v-for="contact in allContacts"
            :key="contact.id"
            class="contact-item"
            :class="{ selected: selectedContacts.includes(contact.id) }"
            @click="toggleContact(contact.id)"
          >
            {{ contact.nombre }}
          </div>
          <p v-if="allContacts.length === 0" class="hint">No hay contactos. Crea algunos primero.</p>
        </div>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="form-actions">
        <button type="button" @click="router.push('/citas')" class="btn-cancel">Cancelar</button>
        <button type="submit" :disabled="loading" class="btn-primary">
          {{ loading ? 'Guardando...' : 'Guardar' }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form-page {
  max-width: 600px;
  margin: 0 auto;
}
.form-page h1 {
  margin-bottom: 1.5rem;
}
.form {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
}
.field {
  margin-bottom: 1rem;
}
.field label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}
.field input, .field textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}
.field textarea {
  resize: vertical;
  font-family: inherit;
}
.field-row {
  display: flex;
  gap: 1rem;
}
.field-row .field {
  flex: 1;
}
.contact-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.contact-item {
  background: #ecf0f1;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.85rem;
  cursor: pointer;
  user-select: none;
}
.contact-item.selected {
  background: #3498db;
  color: white;
}
.hint {
  font-size: 0.85rem;
  color: #888;
  margin: 0;
}
.btn-primary {
  padding: 0.5rem 1.5rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}
.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.btn-cancel {
  padding: 0.5rem 1.5rem;
  background: transparent;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}
.form-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
}
.error {
  color: #e74c3c;
  font-size: 0.875rem;
}
</style>
