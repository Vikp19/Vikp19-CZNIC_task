<template>
  <div class="user-menu" ref="menuRef">
    <div class="user-menu__header">
      <div class="user-menu__avatar">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#1976D2">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      </div>
      <div class="user-menu__info">
        <div class="user-menu__name">{{ user.name }}</div>
        <div class="user-menu__role">{{ user.role }}</div>
      </div>
    </div>
    <div class="user-menu__divider"></div>
    <button class="user-menu__item" @click="$emit('close')">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#757575">
        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
      </svg>
      Logout
    </button>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'

export default {
  name: 'UserMenu',
  props: {
    user: {
      type: Object,
      required: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const menuRef = ref(null)

    function handleClickOutside(event) {
      if (menuRef.value && !menuRef.value.contains(event.target)) {
        emit('close')
      }
    }

    onMounted(() => {
      setTimeout(() => {
        document.addEventListener('click', handleClickOutside)
      }, 0)
    })

    onUnmounted(() => {
      document.removeEventListener('click', handleClickOutside)
    })

    return { menuRef }
  }
}
</script>

<style scoped>
.user-menu {
  position: absolute;
  top: 56px;
  right: 16px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.18);
  min-width: 220px;
  z-index: 1000;
  overflow: hidden;
}

.user-menu__header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
}

.user-menu__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #E3F2FD;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-menu__name {
  font-weight: 600;
  font-size: 14px;
  color: #212121;
}

.user-menu__role {
  font-size: 12px;
  color: #757575;
  margin-top: 2px;
}

.user-menu__divider {
  height: 1px;
  background: #e0e0e0;
}

.user-menu__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 14px;
  color: #424242;
  text-align: left;
  transition: background 0.15s;
}

.user-menu__item:hover {
  background: #f5f5f5;
}
</style>
