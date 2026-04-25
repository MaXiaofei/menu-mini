<template>
  <view class="page">
    <button v-if="!accessToken" @tap="goLogin">去登录</button>
    <view v-else>
      <text>{{ nickname || '未设置昵称' }}</text>
      <button @tap="logout">退出登录</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const accessToken = computed(() => authStore.accessToken)
const nickname = computed(() => authStore.nickname)

function goLogin() {
  uni.navigateTo({ url: '/pages/login/index' })
}

function logout() {
  authStore.clearSession()
}
</script>

