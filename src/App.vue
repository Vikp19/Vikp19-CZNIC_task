<template>
  <div class="app-root">
    <AppHeader :user="user" />
    <div class="app-body">
      <aside class="sidebar">
        <div class="sidebar-label">APPLICATIONS</div>
        <nav class="sidebar-nav">
          <div class="sidebar-item sidebar-item--active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
            Registry
          </div>
        </nav>
      </aside>
      <main class="main-content">
        <div v-if="loading" class="loading">Loading domain data...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <DomainDetail v-else-if="domain" :domain="domain" />
      </main>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import DomainDetail from './components/DomainDetail.vue'

export default {
  name: 'App',
  components: { AppHeader, DomainDetail },
  setup() {
    const domain = ref(null)
    const loading = ref(true)
    const error = ref(null)
    const user = ref({ name: 'Jan Musílek', role: 'admin' })

    onMounted(async () => {
      try {
        const res = await fetch('/domain-detail.json')
        if (!res.ok) throw new Error('Failed to fetch domain data')
        domain.value = await res.json()
      } catch (e) {
        error.value = e.message
      } finally {
        loading.value = false
      }
    })

    return { domain, loading, error, user }
  }
}
</script>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Roboto', 'Segoe UI', Arial, sans-serif;
  background: #f0f2f5;
  color: #212121;
  font-size: 14px;
}

.app-root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-body {
  display: flex;
  flex: 1;
}

.sidebar {
  width: 220px;
  min-height: calc(100vh - 56px);
  background: #fff;
  border-right: 1px solid #e0e0e0;
  padding-top: 16px;
  flex-shrink: 0;
}

.sidebar-label {
  font-size: 11px;
  font-weight: 600;
  color: #9e9e9e;
  letter-spacing: 0.08em;
  padding: 0 16px 8px 16px;
  text-transform: uppercase;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
}

.sidebar-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  color: #424242;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  border-left: 3px solid transparent;
  transition: background 0.15s;
}

.sidebar-item:hover {
  background: #f5f5f5;
}

.sidebar-item--active {
  background: #FFF8E1;
  border-left-color: #FFB300;
  color: #E65100;
}

.main-content {
  flex: 1;
  padding: 24px;
  min-width: 0;
}

.loading {
  text-align: center;
  padding: 48px;
  color: #757575;
  font-size: 16px;
}

.error {
  text-align: center;
  padding: 48px;
  color: #F44336;
  font-size: 16px;
}

@media (max-width: 768px) {
  .app-body {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    min-height: auto;
    border-right: none;
    border-bottom: 1px solid #e0e0e0;
  }

  .main-content {
    padding: 16px;
  }
}
</style>
