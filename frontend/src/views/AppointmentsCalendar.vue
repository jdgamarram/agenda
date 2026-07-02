<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAppointmentsStore } from '../stores/appointments.js'

const router = useRouter()
const store = useAppointmentsStore()

const currentMonth = ref(new Date().getMonth())
const currentYear = ref(new Date().getFullYear())

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

const daysInMonth = computed(() => new Date(currentYear.value, currentMonth.value + 1, 0).getDate())
const firstDayOfMonth = computed(() => new Date(currentYear.value, currentMonth.value, 1).getDay())

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
  loadAppointments()
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
  loadAppointments()
}

function formatDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function getMonthRange() {
  const desde = formatDate(currentYear.value, currentMonth.value, 1)
  const hasta = formatDate(currentYear.value, currentMonth.value, daysInMonth.value)
  return { desde, hasta }
}

function loadAppointments() {
  const { desde, hasta } = getMonthRange()
  store.fetchAll(desde, hasta)
}

function getAppointmentsForDay(day) {
  const date = formatDate(currentYear.value, currentMonth.value, day)
  return store.appointments.filter(a => a.fecha === date)
}

function goToNew() {
  router.push('/citas/nueva')
}

function goToEdit(id) {
  router.push(`/citas/${id}`)
}

onMounted(loadAppointments)
</script>

<template>
  <div class="calendar-page">
    <div class="calendar-header">
      <h1>Citas</h1>
      <button class="btn-primary" @click="goToNew">+ Nueva cita</button>
    </div>

    <div class="calendar-nav">
      <button @click="prevMonth" class="btn-nav">◀</button>
      <span class="month-label">{{ monthNames[currentMonth] }} {{ currentYear }}</span>
      <button @click="nextMonth" class="btn-nav">▶</button>
    </div>

    <div v-if="store.loading" class="loading">Cargando...</div>

    <div v-else class="calendar">
      <div class="day-headers">
        <div v-for="d in ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb']" :key="d" class="day-header">{{ d }}</div>
      </div>
      <div class="days-grid">
        <div v-for="i in firstDayOfMonth" :key="'empty-' + i" class="day empty"></div>
        <div v-for="day in daysInMonth" :key="day" class="day">
          <div class="day-number">{{ day }}</div>
          <div class="day-appointments">
            <div
              v-for="cita in getAppointmentsForDay(day)"
              :key="cita.id"
              class="day-appointment"
              @click="goToEdit(cita.id)"
            >
              {{ cita.hora.slice(0, 5) }} {{ cita.titulo }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calendar-page {
  width: 100%;
}
.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.calendar-header h1 {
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
.calendar-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.btn-nav {
  background: white;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 0.3rem 0.6rem;
  cursor: pointer;
  font-size: 1rem;
}
.month-label {
  font-size: 1.2rem;
  font-weight: 600;
}
.loading {
  text-align: center;
  color: #888;
  padding: 2rem;
}
.calendar {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.1);
  overflow: hidden;
}
.day-headers {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: #f8f9fa;
  border-bottom: 1px solid #e0e0e0;
}
.day-header {
  padding: 0.5rem;
  text-align: center;
  font-weight: 600;
  font-size: 0.85rem;
}
.days-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}
.day {
  min-height: 100px;
  border-right: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
  padding: 0.3rem;
}
.day:nth-child(7n) {
  border-right: none;
}
.day.empty {
  background: #fafafa;
}
.day-number {
  font-weight: 600;
  font-size: 0.85rem;
  margin-bottom: 0.2rem;
}
.day-appointment {
  background: #3498db;
  color: white;
  padding: 0.15rem 0.3rem;
  border-radius: 3px;
  font-size: 0.7rem;
  margin-bottom: 0.15rem;
  cursor: pointer;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.day-appointment:hover {
  background: #2980b9;
}
</style>
