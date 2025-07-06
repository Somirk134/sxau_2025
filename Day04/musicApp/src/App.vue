<script setup>
import Header from './pages/components/Header.vue'
import Player from './pages/components/Player.vue';
// 引入头部组件
</script>

<template>
  <!-- 使用组件 -->
  <Header></Header>
  <!-- 路由出口 -->
  <RouterView />
  <!-- 占位div -->
   <div style="height: 50px;"></div>
  <!-- 播放器组件 -->
  <Player></Player>
</template>

<style scoped>
</style>