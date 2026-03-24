import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StateFlagsSection from '../src/components/StateFlagsSection.vue'

const stateFlags = {
  flags: [
    { name: 'serverBlocked', active: false, description: 'Administratively blocked' },
    { name: 'serverDeleteProhibited', active: true, description: 'Deletion forbidden' },
    { name: 'expirationWarning', active: true, description: 'The domain expires in 30 days' },
    { name: 'expired', active: false, description: 'Domain expired' }
  ],
  groups: [
    ['serverBlocked', 'serverDeleteProhibited'],
    ['expirationWarning', 'expired']
  ]
}

describe('StateFlagsSection', () => {
  describe('Brief mode (verbose=false)', () => {
    it('shows only active flags', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: false }
      })
      expect(wrapper.text()).toContain('Deletion forbidden')
      expect(wrapper.text()).toContain('The domain expires in 30 days')
      expect(wrapper.text()).not.toContain('Administratively blocked')
      expect(wrapper.text()).not.toContain('Domain expired')
    })

    it('shows green check icons for active flags', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: false }
      })
      const activeIcons = wrapper.findAll('.flag-icon--active')
      expect(activeIcons.length).toBe(2)
    })

    it('does not show inactive flag icons', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: false }
      })
      const inactiveIcons = wrapper.findAll('.flag-icon--inactive')
      expect(inactiveIcons.length).toBe(0)
    })
  })

  describe('Verbose mode (verbose=true)', () => {
    it('shows all flags', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: true }
      })
      expect(wrapper.text()).toContain('Administratively blocked')
      expect(wrapper.text()).toContain('Deletion forbidden')
      expect(wrapper.text()).toContain('The domain expires in 30 days')
      expect(wrapper.text()).toContain('Domain expired')
    })

    it('shows green icon for active flags', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: true }
      })
      const activeIcons = wrapper.findAll('.flag-icon--active')
      expect(activeIcons.length).toBe(2)
    })

    it('shows red icon for inactive flags', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: true }
      })
      const inactiveIcons = wrapper.findAll('.flag-icon--inactive')
      expect(inactiveIcons.length).toBe(2)
    })

    it('renders flag columns for groups', () => {
      const wrapper = mount(StateFlagsSection, {
        props: { stateFlags, verbose: true }
      })
      const columns = wrapper.findAll('.flags-column')
      expect(columns.length).toBe(2)
    })
  })
})
