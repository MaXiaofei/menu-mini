<template>
  <view class="page">
    <view class="title">创建做饭会话</view>
    <view style="margin: 8px 0">开始时间（ISO，如 2026-05-09T18:30:00）</view>
    <input v-model="startedAt" style="border: 1px solid #ccc; padding: 6px; margin-bottom: 12px" />
    <view style="margin: 8px 0">模式</view>
    <radio-group @change="onMode">
      <label><radio value="template" :checked="mode === 'template'" /> 使用模板</label>
      <label style="margin-left: 12px"><radio value="dishes" :checked="mode === 'dishes'" /> 自选菜品</label>
    </radio-group>
    <view v-if="mode === 'template'" style="margin-top: 12px">
      <text>模板 ID</text>
      <input v-model="templateIdStr" type="number" style="border: 1px solid #ccc; padding: 6px; display: block; margin-top: 6px" />
    </view>
    <view v-else style="margin-top: 12px">
      <text>菜品 ID（逗号分隔）</text>
      <input v-model="dishIdsStr" style="border: 1px solid #ccc; padding: 6px; display: block; margin-top: 6px" />
    </view>
    <button style="margin-top: 16px" @tap="submit">提交</button>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { createCookSession } from '../../api/cook-session'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const mode = ref<'template' | 'dishes'>('template')
const startedAt = ref('2026-05-09T18:30:00')
const templateIdStr = ref('1')
const dishIdsStr = ref('1,2')
const authStore = useAuthStore()

function onMode(e: { detail: { value: string } }) {
  mode.value = e.detail.value === 'dishes' ? 'dishes' : 'template'
}

async function submit() {
  try {
    let sessionId: number
    if (mode.value === 'template') {
      const tid = Number(templateIdStr.value)
      sessionId = await createCookSession({
        templateId: tid,
        dishIds: [],
        startedAt: startedAt.value,
      })
    } else {
      const ids = dishIdsStr.value
        .split(/[,，\s]+/)
        .map((s) => Number(s.trim()))
        .filter((n) => !Number.isNaN(n) && n > 0)
      sessionId = await createCookSession({
        templateId: null,
        dishIds: ids,
        startedAt: startedAt.value,
      })
    }
    uni.showToast({ title: '创建成功', icon: 'success' })
    uni.navigateTo({ url: `/pages/cook/detail?id=${sessionId}` })
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '失败', icon: 'none' })
  }
}

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>
