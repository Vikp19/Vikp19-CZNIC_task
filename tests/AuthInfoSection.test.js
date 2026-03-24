import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AuthInfoSection from '../src/components/AuthInfoSection.vue'

const AUTHINFO = 's3cr3t-p4ssw0rd'

describe('AuthInfoSection', () => {
  it('shows SHOW button initially', () => {
    const wrapper = mount(AuthInfoSection, {
      props: { authinfo: AUTHINFO }
    })
    expect(wrapper.find('.btn-show').exists()).toBe(true)
    expect(wrapper.find('.btn-show').text()).toBe('SHOW')
  })

  it('hides authinfo value initially', () => {
    const wrapper = mount(AuthInfoSection, {
      props: { authinfo: AUTHINFO }
    })
    expect(wrapper.find('.authinfo-value').exists()).toBe(false)
    expect(wrapper.text()).not.toContain(AUTHINFO)
  })

  it('reveals authinfo value when SHOW button is clicked', async () => {
    const wrapper = mount(AuthInfoSection, {
      props: { authinfo: AUTHINFO }
    })
    await wrapper.find('.btn-show').trigger('click')
    expect(wrapper.find('.authinfo-value').exists()).toBe(true)
    expect(wrapper.find('.authinfo-value').text()).toBe(AUTHINFO)
  })

  it('hides SHOW button after clicking it', async () => {
    const wrapper = mount(AuthInfoSection, {
      props: { authinfo: AUTHINFO }
    })
    await wrapper.find('.btn-show').trigger('click')
    expect(wrapper.find('.btn-show').exists()).toBe(false)
  })
})
