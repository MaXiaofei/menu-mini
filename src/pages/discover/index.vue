<template>
  <view class="page">
    <view class="card" @tap="goDishList">菜品列表</view>
    <view class="card" @tap="goIngredientList">食材列表</view>
  </view>
</template>

<script setup lang="ts">
function goDishList() {
  uni.navigateTo({ url: '/pages/dish/list' })
}

function goIngredientList() {
  uni.navigateTo({ url: '/pages/ingredient/list' })
}
</script>

