import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EventsSection from '../src/components/EventsSection.vue'

const events = {
  registered: {
    timestamp: '2002-01-14T14:56:00Z',
    registrar_handle: 'REG-CZNIC'
  },
  transferred: {
    timestamp: '2010-06-10T10:49:20.614Z',
    registrar_handle: 'REG-GENREG'
  },
  updated: {
    timestamp: '2016-12-27T14:12:25.714Z',
    registrar_handle: 'REG-GENREG'
  },
  unregistered: null
}

describe('EventsSection', () => {
  it('renders all 4 event rows', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const rows = wrapper.findAll('.events-row')
    expect(rows.length).toBe(4)
  })

  it('shows correct labels for each event', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const text = wrapper.text()
    expect(text).toContain('Create date')
    expect(text).toContain('Update date')
    expect(text).toContain('Transfer date')
    expect(text).toContain('Delete date')
  })

  it('formats the registered date correctly', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const text = wrapper.text()
    expect(text).toContain('Jan')
    expect(text).toContain('2002')
    expect(text).toContain('14')
  })

  it('shows dash for null/unregistered date', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const rows = wrapper.findAll('.events-row')
    const deleteRow = rows[3]
    expect(deleteRow.text()).toContain('—')
  })

  it('shows registrar links for non-null events', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const links = wrapper.findAll('.link')
    expect(links.length).toBe(3)
  })

  it('marks non-null dates with active class', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    const activeDates = wrapper.findAll('.events-cell--active')
    expect(activeDates.length).toBe(3)
  })

  it('shows registrar handle for registered event', () => {
    const wrapper = mount(EventsSection, {
      props: { events }
    })
    expect(wrapper.text()).toContain('REG-CZNIC')
  })

  it('handles all-null events gracefully', () => {
    const nullEvents = {
      registered: null,
      transferred: null,
      updated: null,
      unregistered: null
    }
    const wrapper = mount(EventsSection, {
      props: { events: nullEvents }
    })
    const rows = wrapper.findAll('.events-row')
    expect(rows.length).toBe(4)
    const activeDates = wrapper.findAll('.events-cell--active')
    expect(activeDates.length).toBe(0)
  })
})
