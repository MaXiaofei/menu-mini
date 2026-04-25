<template>
  <view class="page">
    <view><text>菜品：{{ detail?.name }}</text></view>
    <view><text>时长：{{ detail?.durationMin }} 分钟</text></view>
    <view><text>难度：{{ detail?.difficulty }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getDishDetail, type Dish } from '../../api/dish'

const detail = ref<Dish | null>(null)

onMounted(async () => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options?: Record<string, string> }
  const id = Number(current.options?.id || 0)
  if (id > 0) {
    detail.value = await getDishDetail(id)
  }
})
</script>

