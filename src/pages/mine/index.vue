<template>
  <view class="page">
    <button v-if="!accessToken" @tap="goLogin">去登录</button>
    <view v-else>
      <text>{{ nickname || '未设置昵称' }}</text>
      <button style="margin-top: 10px" @tap="goMySessions">我的做饭会话</button>
      <button @tap="logout">退出登录</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const authStore = useAuthStore()
const accessToken = computed(() => authStore.accessToken)
const nickname = computed(() => authStore.nickname)

function goLogin() {
  uni.navigateTo({ url: '/pages/login/index' })
}

function goMySessions() {
  uni.navigateTo({ url: '/pages/cook/mine-sessions' })
}

function logout() {
  authStore.clearSession()
  goLogin()
}

onShow(() => {
  ensureMiniAccess(accessToken.value, authStore.clientScopes)
})
</script>

