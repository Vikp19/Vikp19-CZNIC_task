<template>
  <div class="section">
    <div class="section__header">
      <span class="section__title">Events</span>
    </div>
    <div class="section__body section__body--no-pad">
      <table class="events-table">
        <tbody>
          <tr v-for="event in eventRows" :key="event.key" class="events-row">
            <td class="events-cell events-cell--label">{{ event.label }}</td>
            <td class="events-cell events-cell--date" :class="{ 'events-cell--active': event.timestamp }">
              {{ event.timestamp ? formatDate(event.timestamp, '—') : '—' }}
            </td>
            <td class="events-cell events-cell--registrar-label">
              <template v-if="event.registrar_handle">Registrar:</template>
            </td>
            <td class="events-cell events-cell--registrar">
              <a v-if="event.registrar_handle" href="#" class="link">{{ event.registrar_handle }}</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { useFormatDate } from '../composables/useFormatDate.js'

export default {
  name: 'EventsSection',
  props: {
    events: {
      type: Object,
      required: true
    }
  },
  setup() {
    return useFormatDate()
  },
  computed: {
    eventRows() {
      return [
        { key: 'registered',   label: 'Create date',   ...this.eventFields(this.events.registered) },
        { key: 'updated',      label: 'Update date',   ...this.eventFields(this.events.updated) },
        { key: 'transferred',  label: 'Transfer date', ...this.eventFields(this.events.transferred) },
        { key: 'unregistered', label: 'Delete date',   ...this.eventFields(this.events.unregistered) }
      ]
    }
  },
  methods: {
    eventFields(event) {
      return {
        timestamp: event?.timestamp || null,
        registrar_handle: event?.registrar_handle || null
      }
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

.section__body--no-pad {
  padding: 0;
}

.events-table {
  width: 100%;
  border-collapse: collapse;
}

.events-row {
  border-bottom: 1px solid #f0f0f0;
}

.events-row:last-child {
  border-bottom: none;
}

.events-cell {
  padding: 10px 12px;
  font-size: 13px;
  vertical-align: middle;
}

.events-cell--label {
  color: #757575;
  white-space: nowrap;
  width: 110px;
  font-weight: 500;
}

.events-cell--date {
  color: #9e9e9e;
  white-space: nowrap;
}

.events-cell--date.events-cell--active {
  color: #E65100;
  font-weight: 500;
}

.events-cell--registrar-label {
  color: #757575;
  white-space: nowrap;
  font-size: 12px;
}

.events-cell--registrar {
  color: #1565C0;
}

.link {
  color: #1565C0;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}
</style>
