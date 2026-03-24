<template>
  <div class="section">
    <div class="section__header">
      <span class="section__title">NSSet</span>
    </div>
    <div class="section__body">
      <div class="field-row">
        <span class="field-label">Handle:</span>
        <a href="#" class="link">{{ nsset.handle }}</a>
      </div>
      <div class="field-row">
        <span class="field-label">Registrar:</span>
        <a href="#" class="link">{{ nsset.registrar }}</a>
      </div>
      <div v-if="nsset.dns && nsset.dns.length > 0" class="dns-section">
        <div class="dns-label">DNS Servers:</div>
        <div v-for="(dns, idx) in nsset.dns" :key="idx" class="dns-item">
          <span class="dns-name">{{ dns.name }}</span>
          <span v-if="dns.ip_address" class="dns-ip">{{ dns.ip_address }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NsSetSection',
  props: {
    nsset: {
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

.dns-section {
  margin-top: 12px;
}

.dns-label {
  font-size: 12px;
  font-weight: 600;
  color: #757575;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 6px;
}

.dns-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 5px 8px;
  background: #f5f5f5;
  border-radius: 3px;
  margin-bottom: 4px;
  font-size: 13px;
}

.dns-name {
  color: #212121;
  font-weight: 500;
  flex: 1;
}

.dns-ip {
  color: #757575;
  font-family: 'Courier New', Courier, monospace;
  font-size: 12px;
}
</style>
