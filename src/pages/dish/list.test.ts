import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import DishListPage from './list.vue'

const { listDishesMock } = vi.hoisted(() => ({
  listDishesMock: vi.fn(async () => []),
}))

vi.mock('../../api/dish', () => ({
  listDishes: listDishesMock,
}))

vi.mock('../../stores/auth', () => ({
  useAuthStore: () => ({
    accessToken: 'token-1',
    clientScopes: ['mini'],
  }),
}))

vi.mock('../../utils/guard', () => ({
  ensureMiniAccess: vi.fn(() => true),
}))

vi.mock('@dcloudio/uni-app', () => ({
  onShow: vi.fn(),
}))

describe('dish list page', () => {
  it('renders dish list title', async () => {
    const wrapper = mount(DishListPage)
    await nextTick()
    expect(listDishesMock).toHaveBeenCalledTimes(1)
    expect(wrapper.text()).toContain('菜品列表')
  })
})
