<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useContactsStore } from '../stores/contacts.js'

const router = useRouter()
const route = useRoute()
const store = useContactsStore()

const isEdit = !!route.params.id
const nombre = ref('')
const telefonos = ref([{ numero: '', tipo: '' }])
const emails = ref([{ email: '', tipo: '' }])
const etiquetas = ref([])
const grupos = ref([])
const error = ref('')
const loading = ref(false)

onMounted(async () => {
  if (isEdit) {
    try {
      const contact = await store.fetchOne(route.params.id)
      nombre.value = contact.nombre
      telefonos.value = contact.telefonos?.length ? contact.telefonos : [{ numero: '', tipo: '' }]
      emails.value = contact.emails?.length ? contact.emails : [{ email: '', tipo: '' }]
      etiquetas.value = contact.etiquetas?.map(e => e.id) || []
      grupos.value = contact.grupos?.map(g => g.id) || []
    } catch {
      error.value = 'Error al cargar el contacto'
    }
  }
})

function addTelefono() {
  telefonos.value.push({ numero: '', tipo: '' })
}

function removeTelefono(i) {
  telefonos.value.splice(i, 1)
}

function addEmail() {
  emails.value.push({ email: '', tipo: '' })
}

function removeEmail(i) {
  emails.value.splice(i, 1)
}

async function handleSubmit() {
  if (!nombre.value.trim()) {
    error.value = 'El nombre es requerido'
    return
  }
  error.value = ''
  loading.value = true

  const data = {
    nombre: nombre.value.trim(),
    telefonos: telefonos.value.filter(t => t.numero),
    emails: emails.value.filter(e => e.email),
    etiquetas: etiquetas.value,
    grupos: grupos.value
  }

  try {
    if (isEdit) {
      await store.update(route.params.id, data)
    } else {
      await store.create(data)
    }
    router.push('/contactos')
  } catch (e) {
    error.value = e.response?.data?.error || 'Error al guardar'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="form-page">
    <h1>{{ isEdit ? 'Editar contacto' : 'Nuevo contacto' }}</h1>

    <form @submit.prevent="handleSubmit" class="form">
      <div class="field">
        <label>Nombre *</label>
        <input v-model="nombre" type="text" placeholder="Nombre del contacto" />
      </div>

      <div class="field-group">
        <label>Teléfonos</label>
        <div v-for="(tel, i) in telefonos" :key="i" class="subfield">
          <input v-model="tel.numero" type="text" placeholder="Número" />
          <input v-model="tel.tipo" type="text" placeholder="Tipo (casa, movil...)" />
          <button type="button" @click="removeTelefono(i)" v-if="telefonos.length > 1" class="btn-remove">×</button>
        </div>
        <button type="button" @click="addTelefono" class="btn-add">+ Añadir teléfono</button>
      </div>

      <div class="field-group">
        <label>Emails</label>
        <div v-for="(em, i) in emails" :key="i" class="subfield">
          <input v-model="em.email" type="email" placeholder="Email" />
          <input v-model="em.tipo" type="text" placeholder="Tipo (trabajo, personal...)" />
          <button type="button" @click="removeEmail(i)" v-if="emails.length > 1" class="btn-remove">×</button>
        </div>
        <button type="button" @click="addEmail" class="btn-add">+ Añadir email</button>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="form-actions">
        <button type="button" @click="router.push('/contactos')" class="btn-cancel">Cancelar</button>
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
.field label, .field-group > label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.3rem;
}
.field input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
  box-sizing: border-box;
}
.field-group {
  margin-bottom: 1rem;
}
.subfield {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}
.subfield input {
  flex: 1;
  padding: 0.4rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
}
.btn-remove {
  background: transparent;
  border: none;
  color: #e74c3c;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0 0.3rem;
}
.btn-add {
  background: transparent;
  border: 1px dashed #3498db;
  color: #3498db;
  padding: 0.3rem 0.6rem;
  border-radius: 4px;
  font-size: 0.8rem;
  cursor: pointer;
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
