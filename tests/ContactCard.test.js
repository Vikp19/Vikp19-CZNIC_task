import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ContactCard from '../src/components/ContactCard.vue'

const contact = {
  handle: 'KNIHOVNIK',
  organization: 'Neviditelná univerzita',
  name: 'Knihovník',
  publish: {
    organization: true,
    name: false
  }
}

const contactUnpublished = {
  handle: 'MRAKOPLAS',
  organization: 'Neviditelná univerzita',
  name: 'Mrakoplaš',
  publish: {
    organization: false,
    name: false
  }
}

describe('ContactCard', () => {
  describe('Brief mode (verbose=false)', () => {
    it('shows handle as a link', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: false, label: 'Knihovník' }
      })
      const link = wrapper.find('a.link')
      expect(link.exists()).toBe(true)
      expect(link.text()).toBe('KNIHOVNIK')
    })

    it('shows label before handle', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: false, label: 'Knihovník' }
      })
      expect(wrapper.find('.contact-brief__label').text()).toBe('Knihovník:')
    })

    it('uses contact name as label when label prop not provided', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: false }
      })
      expect(wrapper.find('.contact-brief__label').text()).toContain('Knihovník')
    })

    it('does not show full card details in brief mode', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: false, label: 'Knihovník' }
      })
      expect(wrapper.find('.contact-card').exists()).toBe(false)
    })
  })

  describe('Verbose mode (verbose=true)', () => {
    it('shows handle as link in verbose mode', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      expect(wrapper.find('.contact-card').exists()).toBe(true)
      const link = wrapper.find('a.link')
      expect(link.text()).toBe('KNIHOVNIK')
    })

    it('shows organization field', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      expect(wrapper.text()).toContain('Neviditelná univerzita')
    })

    it('shows name field', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      expect(wrapper.text()).toContain('Knihovník')
    })

    it('shows publish icons', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      const publishIcons = wrapper.findAll('.publish-icon')
      expect(publishIcons.length).toBe(2)
    })

    it('shows open eye icon when organization is published', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      const svgs = wrapper.findAll('.publish-icon svg')
      expect(svgs[0].html()).toContain('#4CAF50')
    })

    it('shows closed eye icon when name is not published', () => {
      const wrapper = mount(ContactCard, {
        props: { contact, verbose: true }
      })
      const svgs = wrapper.findAll('.publish-icon svg')
      expect(svgs[1].html()).toContain('#9e9e9e')
    })

    it('shows correct icons for fully unpublished contact', () => {
      const wrapper = mount(ContactCard, {
        props: { contact: contactUnpublished, verbose: true }
      })
      const svgs = wrapper.findAll('.publish-icon svg')
      expect(svgs[0].html()).toContain('#9e9e9e')
      expect(svgs[1].html()).toContain('#9e9e9e')
    })
  })
})
