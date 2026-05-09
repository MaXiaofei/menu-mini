<template>
  <view class="page">
    <input v-model="form.username" placeholder="账号" />
    <input v-model="form.password" password placeholder="密码" />
    <button @tap="submit">登录</button>
    <text v-if="errorMessage">{{ errorMessage }}</text>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { login } from '../../api/auth'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const errorMessage = ref('')
const form = reactive({
  username: '',
  password: '',
  clientType: 'mini' as const,
})

async function submit() {
  errorMessage.value = ''
  try {
    const session = await login(form)
    authStore.setSession({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      nickname: session.nickname,
      clientScopes: session.clientScopes ?? [],
    })
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '登录失败'
  }
}
</script>

