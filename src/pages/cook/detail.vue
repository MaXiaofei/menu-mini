<template>
  <view class="page">
    <view class="title">会话 #{{ sessionId }}</view>
    <view style="margin-top: 12px; font-weight: bold">时间线</view>
    <view v-for="ev in events" :key="ev.id" style="padding: 8px 0; border-bottom: 1px solid #eee">
      <text>{{ ev.eventTime }} {{ ev.eventType }}</text>
      <view v-if="ev.content" style="color: #666; font-size: 12px">{{ ev.content }}</view>
    </view>
    <view v-if="!events.length" style="color: #888">暂无事件</view>
    <view style="margin-top: 16px">
      <input v-model="newEventType" placeholder="事件类型如 STEP" style="border: 1px solid #ccc; padding: 6px; margin-bottom: 6px" />
      <input v-model="newEventContent" placeholder="内容" style="border: 1px solid #ccc; padding: 6px; margin-bottom: 6px" />
      <button size="mini" @tap="addEvent">追加事件</button>
    </view>
    <view style="margin-top: 20px; font-weight: bold">复盘</view>
    <textarea v-model="retro.summary" placeholder="总结" style="width: 100%; border: 1px solid #ccc; min-height: 60px" />
    <textarea v-model="retro.improvement" placeholder="改进" style="width: 100%; border: 1px solid #ccc; min-height: 60px; margin-top: 6px" />
    <button style="margin-top: 8px" size="mini" @tap="onSaveRetro">保存复盘</button>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import {
  appendCookEvent,
  getRetrospective,
  listCookEvents,
  saveRetrospective,
  type CookEventVO,
} from '../../api/cook-session'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const sessionId = ref(0)
const events = ref<CookEventVO[]>([])
const newEventType = ref('STEP')
const newEventContent = ref('')
const retro = reactive({
  summary: '',
  improvement: '',
  retryAdvice: '',
})
const authStore = useAuthStore()

async function reload() {
  if (!sessionId.value) return
  events.value = await listCookEvents(sessionId.value)
  const r = await getRetrospective(sessionId.value)
  retro.summary = r?.summary ?? ''
  retro.improvement = r?.improvement ?? ''
  retro.retryAdvice = r?.retryAdvice ?? ''
}

onLoad(async (q: Record<string, string | undefined>) => {
  sessionId.value = Number(q.id)
  await reload()
})

async function addEvent() {
  try {
    const now = new Date().toISOString().slice(0, 19)
    await appendCookEvent(sessionId.value, {
      eventType: newEventType.value || 'STEP',
      eventTime: now,
      content: newEventContent.value || undefined,
    })
    newEventContent.value = ''
    await reload()
    uni.showToast({ title: '已追加', icon: 'success' })
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '失败', icon: 'none' })
  }
}

async function onSaveRetro() {
  try {
    await saveRetrospective(sessionId.value, {
      summary: retro.summary || undefined,
      improvement: retro.improvement || undefined,
      retryAdvice: retro.retryAdvice || undefined,
    })
    uni.showToast({ title: '已保存', icon: 'success' })
  } catch (e) {
    uni.showToast({ title: e instanceof Error ? e.message : '失败', icon: 'none' })
  }
}

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})
</script>
