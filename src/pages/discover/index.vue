<template>
  <view class="page">
    <view class="card" @tap="goDishList">菜品列表</view>
    <view class="card" @tap="goIngredientList">食材列表</view>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app'
import { useAuthStore } from '../../stores/auth'
import { ensureMiniAccess } from '../../utils/guard'

const authStore = useAuthStore()

onShow(() => {
  ensureMiniAccess(authStore.accessToken, authStore.clientScopes)
})

function goDishList() {
  uni.navigateTo({ url: '/pages/dish/list' })
}

function goIngredientList() {
  uni.navigateTo({ url: '/pages/ingredient/list' })
}
</script>

