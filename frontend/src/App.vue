<script setup>
import { useAuthStore } from './stores/auth.js'

const auth = useAuthStore()
</script>

<template>
  <div class="app">
    <nav class="navbar" v-if="auth.isAuthenticated">
      <div class="nav-brand">Agenda Personal</div>
      <div class="nav-links">
        <router-link to="/contactos">Contactos</router-link>
        <router-link to="/citas">Citas</router-link>
        <button class="btn-logout" @click="auth.logout(); $router.push('/login')">Cerrar sesión</button>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f5f5f5;
}

.navbar {
  background: #2c3e50;
  color: white;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
}

.nav-brand {
  font-size: 1.25rem;
  font-weight: 600;
}

.nav-links {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 4px;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background: rgba(255, 255, 255, 0.15);
}

.btn-logout {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.5);
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  cursor: pointer;
}

.btn-logout:hover {
  background: rgba(255, 255, 255, 0.15);
}

.main-content {
  padding: 1.5rem;
  max-width: 960px;
  margin: 0 auto;
}
</style>
