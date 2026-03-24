<template>
  <div class="section">
    <div class="section__header">
      <span class="section__title">State Flags</span>
    </div>
    <div class="section__body">
      <template v-if="!verbose">
        <div v-if="activeFlags.length === 0" class="no-flags">No active flags</div>
        <div v-else class="flags-list">
          <div v-for="flag in activeFlags" :key="flag.name" class="flag-item">
            <span class="flag-icon flag-icon--active">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#4CAF50">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
            </span>
            <span class="flag-description">{{ flag.description }}</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="flags-columns">
          <div v-for="(group, gIdx) in allColumns" :key="gIdx" class="flags-column">
            <div v-for="flag in group" :key="flag.name" class="flag-item">
              <span class="flag-icon" :class="flag.active ? 'flag-icon--active' : 'flag-icon--inactive'">
                <svg v-if="flag.active" width="16" height="16" viewBox="0 0 24 24" fill="#4CAF50">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                </svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="#F44336">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                </svg>
              </span>
              <span class="flag-description" :class="{ 'flag-description--inactive': !flag.active }">
                {{ flag.description }}
              </span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StateFlagsSection',
  props: {
    stateFlags: {
      type: Object,
      required: true
    },
    verbose: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    allFlags() {
      return this.stateFlags?.flags || []
    },
    activeFlags() {
      return this.allFlags.filter(f => f.active)
    },
    flagsByName() {
      return Object.fromEntries(this.allFlags.map(f => [f.name, f]))
    },
    allColumns() {
      const groups = this.stateFlags?.groups || []
      const groupedNames = new Set(groups.flat())
      const columns = groups.map(group => group.map(name => this.flagsByName[name]).filter(Boolean))
      const ungrouped = this.allFlags.filter(f => !groupedNames.has(f.name))
      if (ungrouped.length > 0) columns.push(ungrouped)
      return columns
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

.no-flags {
  color: #9e9e9e;
  font-style: italic;
  font-size: 13px;
}

.flags-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.flags-columns {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.flags-column {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  flex: 1;
}

.flag-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.flag-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.flag-description {
  font-size: 13px;
  color: #212121;
  line-height: 1.4;
}

.flag-description--inactive {
  color: #9e9e9e;
}
</style>
