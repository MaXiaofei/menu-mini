<template>
  <view class="page">
    <view><text>菜品：{{ detail?.name }}</text></view>
    <view><text>时长：{{ detail?.durationMin }} 分钟</text></view>
    <view><text>难度：{{ detail?.difficulty }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { getDishDetail, type Dish } from '../../api/dish'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const detail = ref<Dish | null>(null)
const authStore = useAuthStore()

onMounted(async () => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options?: Record<string, string> }
  const id = Number(current.options?.id || 0)
  if (id > 0) {
    detail.value = await getDishDetail(id)
  }
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>

