<template>
  <view class="page">
    <view v-for="item in rows" :key="item.id" @tap="goDetail(item.id)" style="padding: 8px 0; border-bottom: 1px solid #eee">
      <text>{{ item.name }}</text>
      <text style="margin-left: 8px; color: #888">{{ item.unit }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { listIngredients, type Ingredient } from '../../api/ingredient'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const rows = ref<Ingredient[]>([])
const authStore = useAuthStore()

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/ingredient/detail?id=${id}` })
}

onMounted(async () => {
  rows.value = await listIngredients()
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>

