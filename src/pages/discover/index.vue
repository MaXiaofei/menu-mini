<template>
  <view class="page">
    <view class="card" @tap="goDishList">菜品列表</view>
    <view class="card" @tap="goIngredientList">食材列表</view>
    <view class="card" @tap="goTemplateList">菜单模板</view>
    <view class="card" @tap="goCookCreate">创建做饭会话</view>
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

function goTemplateList() {
  uni.navigateTo({ url: '/pages/template/list' })
}

function goCookCreate() {
  uni.navigateTo({ url: '/pages/cook/create' })
}
</script>

