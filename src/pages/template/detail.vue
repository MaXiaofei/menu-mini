<template>
  <view class="page" v-if="detail">
    <view class="title">{{ detail.name }}</view>
    <view style="margin: 8px 0; color: #555">场景 {{ detail.scene || '-' }} / 口味 {{ detail.flavor || '-' }}</view>
    <view style="margin-top: 12px; font-weight: bold">关联菜品 ID</view>
    <view style="color: #333">{{ (detail.dishIds || []).join(', ') || '无' }}</view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import { getMenuTemplateDetail, type MenuTemplateDetail } from '../../api/menu-template'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const detail = ref<MenuTemplateDetail | null>(null)
const authStore = useAuthStore()

onLoad(async (q: Record<string, string | undefined>) => {
  const id = Number(q.id)
  if (!id) return
  try {
    detail.value = await getMenuTemplateDetail(id)
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '加载失败', icon: 'none' })
  }
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>
