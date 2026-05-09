<template>
  <view class="page">
    <view class="title">我的做饭会话</view>
    <view v-for="item in rows" :key="item.id" @tap="goDetail(item.id)" style="padding: 10px 0; border-bottom: 1px solid #eee">
      <text>#{{ item.id }} {{ item.templateName || '自选菜' }}</text>
      <view style="font-size: 12px; color: #888">{{ item.startedAt }} · 状态 {{ item.status }}</view>
    </view>
    <text v-if="!rows.length" style="color: #888">暂无会话</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { listMyCookSessions, type CookSessionMineItem } from '../../api/cook-session'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const rows = ref<CookSessionMineItem[]>([])
const authStore = useAuthStore()

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/cook/detail?id=${id}` })
}

onMounted(async () => {
  try {
    const page = await listMyCookSessions(1, 50)
    rows.value = page.records
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '加载失败', icon: 'none' })
  }
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>
