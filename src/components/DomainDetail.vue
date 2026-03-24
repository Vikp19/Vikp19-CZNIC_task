<template>
  <div class="domain-detail">
    <div class="domain-title-bar">
      <h2 class="domain-fqdn">{{ domain.fqdn }}</h2>
      <label class="verbose-toggle">
        <span class="verbose-toggle__label">Verbose view</span>
        <div class="toggle-switch" @click="verbose = !verbose" :class="{ 'toggle-switch--on': verbose }">
          <div class="toggle-switch__thumb"></div>
        </div>
      </label>
    </div>

    <div class="domain-columns">
      <div class="domain-col domain-col--left">
        <AuthInfoSection :authinfo="domain.authinfo" />
        <EventsSection :events="domain.events" />
        <StateFlagsSection :stateFlags="domain.state_flags" :verbose="verbose" />
      </div>

      <div class="domain-col domain-col--right">
        <div class="section">
          <div class="section__header">
            <span class="section__title">Owner</span>
          </div>
          <div class="section__body">
            <div class="field-row">
              <span class="field-label">Registrar:</span>
              <a href="#" class="link">{{ domain.sponsoring_registrar }}</a>
            </div>
            <div v-if="!verbose" class="field-row">
              <span class="field-label">Owner:</span>
              <a href="#" class="link">{{ domain.owner.handle }}</a>
            </div>
            <template v-else>
              <div class="field-row">
                <span class="field-label">Handle:</span>
                <a href="#" class="link">{{ domain.owner.handle }}</a>
              </div>
              <div class="field-row">
                <span class="field-label">Organization:</span>
                <span class="field-value">{{ domain.owner.organization }}</span>
                <PublishIcon :published="domain.owner.publish.organization" />
              </div>
              <div class="field-row">
                <span class="field-label">Name:</span>
                <span class="field-value">{{ domain.owner.name }}</span>
                <PublishIcon :published="domain.owner.publish.name" />
              </div>
            </template>
            <div class="field-row">
              <span class="field-label">Expires:</span>
              <span class="field-value field-value--expires">{{ formatDate(domain.expires_at) }}</span>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section__header">
            <span class="section__title">Administrative Contacts</span>
          </div>
          <div class="section__body">
            <ContactCard
              v-for="contact in domain.administrative_contacts"
              :key="contact.handle"
              :contact="contact"
              :verbose="verbose"
              :label="contact.name"
            />
          </div>
        </div>

        <NsSetSection v-if="domain.nsset" :nsset="domain.nsset" />
        <KeySetSection v-if="domain.keyset" :keyset="domain.keyset" />
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useFormatDate } from '../composables/useFormatDate.js'
import AuthInfoSection from './AuthInfoSection.vue'
import EventsSection from './EventsSection.vue'
import StateFlagsSection from './StateFlagsSection.vue'
import ContactCard from './ContactCard.vue'
import PublishIcon from './PublishIcon.vue'
import NsSetSection from './NsSetSection.vue'
import KeySetSection from './KeySetSection.vue'

export default {
  name: 'DomainDetail',
  components: {
    AuthInfoSection,
    EventsSection,
    StateFlagsSection,
    ContactCard,
    PublishIcon,
    NsSetSection,
    KeySetSection
  },
  props: {
    domain: {
      type: Object,
      required: true
    }
  },
  setup() {
    const verbose = ref(false)
    const { formatDate } = useFormatDate()
    return { verbose, formatDate }
  }
}
</script>

<style scoped>
.domain-detail {
  max-width: 1200px;
}

.domain-title-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 12px;
}

.domain-fqdn {
  font-size: 22px;
  font-weight: 600;
  color: #212121;
  word-break: break-all;
}

.verbose-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}

.verbose-toggle__label {
  font-size: 13px;
  color: #424242;
  font-weight: 500;
}

.toggle-switch {
  width: 42px;
  height: 22px;
  background: #bdbdbd;
  border-radius: 11px;
  cursor: pointer;
  position: relative;
  transition: background 0.2s;
}

.toggle-switch--on {
  background: #1565C0;
}

.toggle-switch__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  background: white;
  border-radius: 50%;
  transition: left 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}

.toggle-switch--on .toggle-switch__thumb {
  left: 22px;
}

.domain-columns {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.domain-col {
  display: flex;
  flex-direction: column;
}

.domain-col--left {
  flex: 3;
  min-width: 0;
}

.domain-col--right {
  flex: 2;
  min-width: 0;
}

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
  min-width: 90px;
  font-weight: 500;
  flex-shrink: 0;
}

.field-value {
  color: #212121;
}

.field-value--expires {
  color: #E65100;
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

@media (max-width: 900px) {
  .domain-columns {
    flex-direction: column;
  }

  .domain-col--left {
    flex: none;
    width: 100%;
  }
}
</style>
