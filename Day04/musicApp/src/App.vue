<script setup>
import { ref, provide } from 'vue';
import Header from './pages/components/Header.vue';
import Player from './pages/components/Player.vue';

// 共享的播放状态
const songList = ref([
  {
    id: 1,
    name: '爱情讯息',
    singer: 'Dj阿智',
    cover: new URL('./resources/封面.jpg', import.meta.url).href,
    url: new URL('./resources/爱情讯息.mp3', import.meta.url).href
  },
  {
    id: 2,
    name: '法修散打',
    singer: 'Dj阿智',
    cover: new URL('./resources/封面.jpg', import.meta.url).href,
    url: new URL('./resources/法修散打.mp3', import.meta.url).href
  },
  {
    id: 3,
    name: '零距离的想念',
    singer: 'Dj阿智',
    cover: new URL('./resources/封面.jpg', import.meta.url).href,
    url: new URL('./resources/零距离的想念.mp3', import.meta.url).href
  },
  {
    id: 4,
    name: '于是',
    singer: 'Dj阿智',
    cover: new URL('./resources/封面.jpg', import.meta.url).href,
    url: new URL('./resources/于是.mp3', import.meta.url).href
  }
]);
const currentSong = ref(songList.value[0] || {});
const isPlaying = ref(false);
const currentIndex = ref(0);

// 提供共享状态和方法
provide('currentSong', currentSong);
provide('isPlaying', isPlaying);
provide('songList', songList);
provide('currentIndex', currentIndex);
provide('updateCurrentSong', (songOrIndex) => {
  let song;
  if (typeof songOrIndex === 'number') {
    song = songList.value[songOrIndex];
    currentIndex.value = songOrIndex;
  } else {
    song = songOrIndex;
    currentIndex.value = songList.value.findIndex(s => s.id === song.id);
  }
  currentSong.value = { ...song };
});
provide('togglePlayState', () => {
  isPlaying.value = !isPlaying.value;
});
</script>

<template>
  <div class="app-container">
    <Header />
    <RouterView />
    <div class="player-placeholder"></div>
    <Player />
  </div>
</template>

<style>
/* 为页面内容添加底部内边距，防止被播放器遮挡 */
.app-container {
  padding-bottom: 70px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: #f7f8fa;
}

.player-placeholder {
  height: 60px;
}
</style>