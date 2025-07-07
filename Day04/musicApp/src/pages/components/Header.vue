<template>
    <div>
        <div class="header">
            <div class="list">
                <van-icon size="22" name="wap-nav" />
            </div>
            <div class="nav">
                <div :class="{ active: currentTag === 1 }" @click="handler(1)">我的</div>
                <div :class="{ active: currentTag === 2 }" @click="handler(2)">发现</div>
                <div :class="{ active: currentTag === 3 }" @click="handler(3)">云村</div>
                <div :class="{ active: currentTag === 4 }" @click="handler(4)">视频</div>
            </div>
            <div class="search">
                <van-icon size="22" name="search" />
            </div>
        </div>
    </div>
</template>

<script setup>
import router from '@/router' // 引入路由实例
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
// currentTag 控制当前导航对应的页面1-我的 2-发现 3-云村 4-视频
const currentTag = ref(1)

// 初始化和监听路由变化更新currentTag
onMounted(() => {
  updateCurrentTagFromRoute()
})

watch(
  () => route.path,
  () => {
    updateCurrentTagFromRoute()
  }
)

const updateCurrentTagFromRoute = () => {
  switch(route.path) {
    case '/mine':
      currentTag.value = 1
      break
    case '/discover':
      currentTag.value = 2
      break
    case '/cloud':
      currentTag.value = 3
      break
    case '/video':
      currentTag.value = 4
      break
  }
}

const handler = (tag) => {
    currentTag.value = tag
    router.push({ path: tag === 1 ? '/mine' : tag === 2 ? '/discover' : tag === 3 ? '/cloud' : '/video' })
}
</script>

<style scoped>
.header {
    display: flex;
    justify-content: space-between;
    padding: 10px 10px 0;
    .nav {
    display: flex;
    width: 180px;
    justify-content: space-around;
    .active {
    font-weight: bold;
    font-family: "微软雅黑";
    color: pink;
}

}
}
</style>