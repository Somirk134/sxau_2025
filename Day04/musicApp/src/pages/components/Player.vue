<template>
    <div class="container">
        <!-- box音乐播放器父容器 -->
        <div class="box">
            <!-- 左侧是图片和文字 -->
            <div class="left">
                <div class="face" :class="{ play: isPlaying, paused: !isPlaying }">
                    <img :src="currentSong?.cover || defaultCover"
                        alt="">
                </div>
                <div style="margin-left: 5px; font-family: '微软雅黑'; ">
                  {{ currentSong?.name || '暂无歌曲' }}（{{ currentSong?.singer || '未知歌手' }}）
                </div>
            </div>
            <!-- 右侧是音乐图标和按钮 -->
            <div class="right">
                <!-- 播放和暂停按钮 -->
                <div class="play_btn" @click="playAll">
                    <van-icon v-if="!isPlaying" name="play-circle-o" size="28"></van-icon>
                    <van-icon v-else name="pause-circle-o" size="28"></van-icon>
                </div>
                <!-- 右侧图标 -->
                <div class="list_icon" style="margin-left: 5px;">
                    <van-icon name="bars" size="28"></van-icon>
                </div>
            </div>
        </div>
        <audio ref="audio" :src="currentSong?.url" />
    </div>
</template>

<script setup>
import { ref, watch, inject, onMounted } from 'vue';
import defaultCover from '@/resources/封面.jpg';
const currentSong = inject('currentSong');
const isPlaying = inject('isPlaying');
const togglePlayState = inject('togglePlayState');
const songList = inject('songList');
const currentIndex = inject('currentIndex');
const updateCurrentSong = inject('updateCurrentSong');
const audio = ref(null);
const isLoading = ref(false);

import { nextTick } from 'vue';

const playAll = () => {
  if (!isPlaying.value) {
    updateCurrentSong(0);
    // 使用nextTick确保currentSong更新后再播放
    nextTick(() => {
      if (!isPlaying.value) togglePlayState();
    });
  } else {
    togglePlayState();
  }
};

// 监听歌曲切换，只做 pause、src、load，不自动 play
watch(() => currentSong?.url, (newUrl) => {
  if (!audio.value || !newUrl) return;
  // 标记加载状态，src更新由模板绑定自动触发加载
  isLoading.value = true;
  audio.value.pause();
});

// 监听播放状态变化，只在 isPlaying.value 为 true 时尝试 play
watch(isPlaying, (val) => {
  // 加载中不响应播放状态变化
  if (!audio.value || isLoading.value) return;
  if (val) {
    audio.value.play().catch(e => {
      console.error('播放失败:', e);
      // 播放失败时重置播放状态
      isPlaying.value = false;
    });
  } else {
    audio.value.pause();
  }
});

// 播放结束后自动播放下一首
onMounted(() => {
    if (audio.value) {
        // 初始加载音频
        audio.value.load();
        
        // 监听元数据加载完成事件
        // 监听音频可播放事件，确保有足够缓冲后再播放
        audio.value.addEventListener('canplaythrough', () => {
            // 加载完成，清除加载状态并尝试播放
            isLoading.value = false;
            if (isPlaying.value) {
                audio.value.play().catch(e => {
                    console.error('音频可播放后播放失败:', e);
                    isPlaying.value = false;
                });
            }
        });
        
        audio.value.addEventListener('ended', () => {
            if (currentIndex.value < songList.value.length - 1) {
                updateCurrentSong(currentIndex.value + 1);
                if (!isPlaying.value) togglePlayState();
            } else {
                if (isPlaying.value) togglePlayState();
            }
        });
    }
});
</script>

<style lang="less" scoped>
//定义图片旋转的动画
@keyframes rotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.container {
    width: 100%;
    height: 60px;
    background-color: #fff;
    border-top: 1px solid #ccc;
    //固定在下方
    position: fixed;
    bottom: 0;
    padding: 10px;
    box-sizing: border-box;

    .box {
        display: flex;
        justify-content: space-between;

        .left {
            display: flex;
            align-items: center;

            .face.play {
                animation: rotate 2s linear infinite;
            }

            .face.paused {
                //设置动画为暂停状态
                animation-play-state: paused;
            }

            .face>img {
                width: 40px;
                height: 40px;
                border-radius: 50%;
            }
        }

        .right {
            display: flex;
            align-items: center;
        }
    }
}
</style>