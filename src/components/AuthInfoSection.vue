<template>
  <div class="section">
    <div class="section__header">
      <span class="section__title">AuthInfo</span>
    </div>
    <div class="section__body">
      <div class="authinfo-row">
        <span class="authinfo-label">AuthInfo:</span>
        <span v-if="revealed" class="authinfo-value">{{ authinfo }}</span>
        <button v-else class="btn-show" @click="show">SHOW</button>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onUnmounted } from 'vue'

export default {
  name: 'AuthInfoSection',
  props: {
    authinfo: {
      type: String,
      required: true
    }
  },
  setup() {
    const revealed = ref(false)
    let timer = null

    function show() {
      revealed.value = true
      timer = setTimeout(() => {
        revealed.value = false
      }, 5000)
    }

    onUnmounted(() => {
      clearTimeout(timer)
    })

    return { revealed, show }
  }
}
</script>

<style scoped>
.section {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin-bottom: 16px;
  overflow: hidden;
}

.section__header {
  background: #f5f5f5;
  border-bottom: 1px solid #e0e0e0;
  padding: 10px 16px;
}

.section__title {
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #424242;
}

.section__body {
  padding: 16px;
}

.authinfo-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.authinfo-label {
  color: #757575;
  font-size: 13px;
  min-width: 70px;
}

.authinfo-value {
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;
  background: #f5f5f5;
  padding: 4px 10px;
  border-radius: 4px;
  color: #212121;
  word-break: break-all;
}

.btn-show {
  background: none;
  border: none;
  color: #1565C0;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  letter-spacing: 0.04em;
  transition: background 0.15s;
}

.btn-show:hover {
  background: #E3F2FD;
}
</style>
