<template>
  <view class="page">
    <view class="title">菜单模板</view>
    <view v-for="item in rows" :key="item.id" @tap="goDetail(item.id)" style="padding: 10px 0; border-bottom: 1px solid #eee">
      <text>{{ item.name }}</text>
      <text style="margin-left: 8px; color: #888">类型 {{ item.templateType }}</text>
    </view>
    <text v-if="!rows.length" style="color: #888">暂无模板</text>
  </view>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { pageMenuTemplates, type MenuTemplate } from '../../api/menu-template'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const rows = ref<MenuTemplate[]>([])
const authStore = useAuthStore()

function goDetail(id: number) {
  uni.navigateTo({ url: `/pages/template/detail?id=${id}` })
}

onMounted(async () => {
  try {
    const page = await pageMenuTemplates(1, 50)
    rows.value = page.records
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '加载失败', icon: 'none' })
  }
})

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>
