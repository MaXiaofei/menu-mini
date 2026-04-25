<template>
  <view class="page">
    <view><text>食材：{{ detail?.name }}</text></view>
    <view><text>单位：{{ detail?.unit }}</text></view>
    <view><text>热量：{{ detail?.caloriesKcalPer100g }}</text></view>
    <view><text>GI：{{ detail?.giValue }}</text></view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getIngredientDetail, type Ingredient } from '../../api/ingredient'

const detail = ref<Ingredient | null>(null)

onMounted(async () => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options?: Record<string, string> }
  const id = Number(current.options?.id || 0)
  if (id > 0) {
    detail.value = await getIngredientDetail(id)
  }
})
</script>

