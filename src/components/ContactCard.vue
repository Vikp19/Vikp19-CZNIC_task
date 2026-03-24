<template>
  <div>
    <div v-if="!verbose" class="contact-brief">
      <span class="contact-brief__label">{{ label || contact.name }}:</span>
      <a href="#" class="link">{{ contact.handle }}</a>
    </div>
    <div v-else class="contact-card">
      <div class="contact-card__row">
        <span class="contact-card__field-label">Handle:</span>
        <a href="#" class="link">{{ contact.handle }}</a>
      </div>
      <div class="contact-card__row">
        <span class="contact-card__field-label">Organization:</span>
        <span class="contact-card__value">{{ contact.organization }}</span>
        <PublishIcon :published="contact.publish.organization" />
      </div>
      <div class="contact-card__row">
        <span class="contact-card__field-label">Name:</span>
        <span class="contact-card__value">{{ contact.name }}</span>
        <PublishIcon :published="contact.publish.name" />
      </div>
    </div>
  </div>
</template>

<script>
import PublishIcon from './PublishIcon.vue'

export default {
  name: 'ContactCard',
  components: { PublishIcon },
  props: {
    contact: {
      type: Object,
      required: true
    },
    verbose: {
      type: Boolean,
      default: false
    },
    label: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.contact-brief {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  padding: 4px 0;
}

.contact-brief__label {
  color: #757575;
}

.link {
  color: #1565C0;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

.contact-card {
  background: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 12px 16px;
  margin-bottom: 8px;
}

.contact-card:last-child {
  margin-bottom: 0;
}

.contact-card__row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 0;
  font-size: 13px;
}

.contact-card__field-label {
  color: #757575;
  min-width: 90px;
  font-weight: 500;
}

.contact-card__value {
  color: #212121;
  flex: 1;
}
</style>
