<template>
  <div class="section">
    <div class="section__header">
      <span class="section__title">KeySet</span>
    </div>
    <div class="section__body">
      <div class="field-row">
        <span class="field-label">Handle:</span>
        <a href="#" class="link">{{ keyset.handle }}</a>
      </div>
      <div class="field-row">
        <span class="field-label">Registrar:</span>
        <a href="#" class="link">{{ keyset.registrar }}</a>
      </div>
      <div v-if="keyset.dns_keys && keyset.dns_keys.length > 0" class="keys-section">
        <div class="keys-label">DNS Keys:</div>
        <div v-for="(key, idx) in keyset.dns_keys" :key="idx" class="key-item">
          <span class="key-value">{{ key }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'KeySetSection',
  props: {
    keyset: {
      type: Object,
      required: true
    }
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

.field-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 13px;
}

.field-label {
  color: #757575;
  min-width: 80px;
  font-weight: 500;
}

.link {
  color: #1565C0;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

.keys-section {
  margin-top: 12px;
}

.keys-label {
  font-size: 12px;
  font-weight: 600;
  color: #757575;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.key-item {
  padding: 6px 10px;
  background: #f5f5f5;
  border-radius: 3px;
  margin-bottom: 4px;
  font-size: 12px;
  overflow: hidden;
}

.key-value {
  font-family: 'Courier New', Courier, monospace;
  color: #424242;
  word-break: break-all;
}
</style>
