<template>
  <header class="app-header">
    <div class="app-header__left">
      <button class="app-header__menu-btn" aria-label="Menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
        </svg>
      </button>
      <span class="app-header__title">Ferda</span>
    </div>
    <div class="app-header__right">
      <button class="app-header__user-btn" @click.stop="toggleMenu" aria-label="User menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
        <span class="app-header__user-name">{{ user.name.toUpperCase() }}</span>
      </button>
    </div>
    <UserMenu v-if="menuOpen" :user="user" @close="menuOpen = false" />
  </header>
</template>

<script>
import { ref } from 'vue'
import UserMenu from './UserMenu.vue'

export default {
  name: 'AppHeader',
  components: { UserMenu },
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  setup() {
    const menuOpen = ref(false)

    function toggleMenu() {
      menuOpen.value = !menuOpen.value
    }

    return { menuOpen, toggleMenu }
  }
}
</script>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #1565C0;
  color: white;
  height: 56px;
  padding: 0 16px;
  position: relative;
  z-index: 100;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.app-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-header__menu-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s;
}

.app-header__menu-btn:hover {
  background: rgba(255,255,255,0.15);
}

.app-header__title {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: white;
}

.app-header__right {
  display: flex;
  align-items: center;
}

.app-header__user-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  color: white;
  padding: 6px 10px;
  border-radius: 4px;
  transition: background 0.15s;
  font-size: 13px;
  font-weight: 500;
}

.app-header__user-btn:hover {
  background: rgba(255,255,255,0.15);
}

.app-header__user-name {
  letter-spacing: 0.04em;
}
</style>
