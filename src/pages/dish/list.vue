<template>
  <view class="page">
    <view class="title">菜品列表</view>
    <view v-for="item in rows" :key="item.id" @tap="goDetail(item.id)" style="padding: 8px 0; border-bottom: 1px solid #eee">
      <text>{{ item.name }}</text>
      <text style="margin-left: 8px; color: #888">{{ item.durationMin }} 分钟</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { listDishes, type Dish } from '../../api/dish'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const rows = ref<Dish[]>([])
const authStore = useAuthStore()

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/dish/detail?id=${id}` })
}

onMounted(async () => {
  rows.value = await listDishes()
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>

