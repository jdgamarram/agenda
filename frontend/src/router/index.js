import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ContactsList from '../views/ContactsList.vue'
import ContactForm from '../views/ContactForm.vue'
import AppointmentsCalendar from '../views/AppointmentsCalendar.vue'
import AppointmentForm from '../views/AppointmentForm.vue'

const routes = [
  { path: '/', redirect: '/contactos' },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/register', name: 'Register', component: RegisterView },
  { path: '/contactos', name: 'Contacts', component: ContactsList, meta: { requiresAuth: true } },
  { path: '/contactos/nuevo', name: 'NewContact', component: ContactForm, meta: { requiresAuth: true } },
  { path: '/contactos/:id', name: 'EditContact', component: ContactForm, meta: { requiresAuth: true }, props: true },
  { path: '/citas', name: 'Appointments', component: AppointmentsCalendar, meta: { requiresAuth: true } },
  { path: '/citas/nueva', name: 'NewAppointment', component: AppointmentForm, meta: { requiresAuth: true } },
  { path: '/citas/:id', name: 'EditAppointment', component: AppointmentForm, meta: { requiresAuth: true }, props: true },
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})
