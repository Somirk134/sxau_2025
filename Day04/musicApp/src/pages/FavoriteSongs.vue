<template>
  <div class="favorite-songs">
    <!-- 头部 -->
    <van-nav-bar
      title="我喜欢的音乐"
      left-arrow
      fixed
      placeholder
      @click-left="onClickLeft"
      :style="{ background: 'linear-gradient(90deg, #ff7a45 0%, #ff4d4f 100%)', color: 'white' }"
    ></van-nav-bar>
    
    <!-- 装饰条 -->
    <div class="header-decoration"></div>
    
    <!-- 加载状态 -->
    <van-loading v-if="isLoading" class="loading-state" type="spinner" color="#ff4d4f"></van-loading>
    
    <!-- 空状态 -->
    <div v-else-if="songList.length === 0" class="empty-state">
      <div class="empty-icon">
        <van-icon name="music-o" size="60" color="#ccc"></van-icon>
      </div>
      <div class="empty-text">暂无收藏的歌曲</div>
      <van-button type="default" size="small" @click="toDiscover">去发现音乐</van-button>
    </div>
    
    <!-- 音乐列表 -->
    <div v-else class="song-list-container">
      <div class="section-header">
        <h2>我喜欢的音乐</h2>
        <span class="song-count">{{ songList.length }}首歌曲</span>
      </div>
      <div class="song-list">
        <div class="cell-group inset">
          <div 
            v-for="(song, index) in songList" 
            :key="song.id"
            class="song-item"
            :class="{ 'playing': currentSong && currentSong.id === song.id }"
            @click="playSong(song)"
          >
            <div class="song-info">
              <div class="song-index">{{ index + 1 }}</div>
              <img :src="song.cover" class="song-cover" />
              <div class="song-detail">
                <div class="song-name">{{ song.name }}</div>
                <div class="song-artist">{{ song.singer }}</div>
              </div>
            </div>
            <div class="song-actions">
              <van-icon 
                v-if="currentSong && currentSong.id === song.id && isPlaying" 
                name="pause" 
                size="20"
                @click.stop="togglePlay"
              ></van-icon>
              <van-icon 
                v-else 
                name="play" 
                size="20"
                @click.stop="handlePlayClick(song)"
              ></van-icon>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 播放列表弹窗 -->
    <van-popup
      v-model:show="showPlaylist"
      position="bottom"
      :style="{ height: '60%' }"
      round
    >
      <div class="playlist">
        <div class="playlist-header">
          <div class="title">播放列表 ({{ songList.length }})</div>
          <div class="actions">
            <van-icon name="delete"></van-icon>
            <span>清空</span>
          </div>
        </div>
        <van-cell-group>
          <van-cell
            v-for="(song, index) in songList"
            :key="song.id"
            :title="song.name"
            :label="song.singer"
            :class="{ 'active': currentSong && currentSong.id === song.id }"
            @click="playSong(song)"
          >
            <template #icon>
              <div class="song-index">{{ index + 1 }}</div>
            </template>
          </van-cell>
        </van-cell-group>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// 注入全局状态
const songList = inject('songList');
const currentSong = inject('currentSong');
const isPlaying = inject('isPlaying');
const updateCurrentSong = inject('updateCurrentSong');
const togglePlayState = inject('togglePlayState');

// 本地状态
const showPlaylist = ref(false);
const isLoading = ref(false);

// 跳转到发现页面
const toDiscover = () => {
  router.push('/discover');
};

// 处理播放按钮点击
const handlePlayClick = (song) => {
  // 如果是同一首歌，切换播放状态
  if (currentSong.value && currentSong.value.id === song.id) {
    togglePlay();
  } else {
    // 否则播放新歌
    playSong(song);
  }
};

// 播放歌曲
const playSong = (song) => {
  if (!song) return;
  // 更新全局当前歌曲
  updateCurrentSong(song);
  // 确保播放状态为true
  if (!isPlaying.value) {
    togglePlayState();
  }
};

// 切换播放/暂停
const togglePlay = () => {
  togglePlayState();
};

// 返回上一页
const onClickLeft = () => {
  router.back();
};
</script>

<style lang="less" scoped>
.favorite-songs {
  padding-bottom: 70px;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4eaf5 100%);
  background-attachment: fixed;
  
  .loading-state {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: calc(100vh - 150px);
    padding: 20px;
    text-align: center;
    
    .empty-icon {
      margin-bottom: 16px;
    }
    
    .empty-text {
      font-size: 16px;
      color: #999;
      margin-bottom: 24px;
    }
  }
  
  @keyframes fadeIn {
    0% { opacity: 0; transform: translateY(10px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  
  .header-decoration {
    height: 4px;
    background: linear-gradient(90deg, #ff7a45 0%, #ff4d4f 100%);
  }
  
  .song-list-container {
    padding: 20px 16px 0;
    max-width: 600px;
    margin: 0 auto;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    
    h2 {
      font-size: 22px;
      font-weight: 600;
      color: #333;
      margin: 0;
      letter-spacing: 0.5px;
      position: relative;
      padding-left: 12px;
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 18px;
        background-color: #ff4d4f;
        border-radius: 2px;
      }
    }
    
    .song-count {
      font-size: 14px;
      color: #888;
      background-color: rgba(0, 0, 0, 0.03);
      padding: 4px 12px;
      border-radius: 20px;
      transition: all 0.2s ease;
      
      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }
    }
  }
  
  .song-list {
    margin: 10px 0;
    padding: 0 12px;
    max-height: calc(100vh - 220px);
    overflow-y: auto;
    
    &::-webkit-scrollbar {
      width: 4px;
    }
    
    &::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.02);
      border-radius: 2px;
    }
    
    &::-webkit-scrollbar-thumb {
      background: rgba(255, 77, 79, 0.3);
      border-radius: 2px;
    }
    
    &::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 77, 79, 0.5);
    }
  
    .song-item {
      display: flex;
      align-items: center;
      padding: 14px 16px;
      background-color: rgba(255, 255, 255, 0.85);
      margin-bottom: 12px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      backdrop-filter: blur(4px);
      animation: fadeIn 0.3s ease-out;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, rgba(255,122,69,0.03) 0%, rgba(255,77,79,0.03) 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
        
        &::before {
          opacity: 1;
        }
      }
      
      &.playing {
        background-color: rgba(255, 77, 79, 0.08);
        border-left: 4px solid #ff4d4f;
        animation: playingPulse 2s infinite;
        
        .song-name {
          color: #ff4d4f;
          font-weight: 500;
        }
        
        .song-index {
          color: white;
          background-color: #ff4d4f;
          font-weight: bold;
        }
      }
      
      @keyframes playingPulse {
        0%, 100% {
          box-shadow: 0 0 0 0 rgba(255, 77, 79, 0.1);
        }
        50% {
          box-shadow: 0 0 0 6px rgba(255, 77, 79, 0);
        }
      }
      
      &:active {
        transform: translateY(0);
        background-color: rgba(255, 255, 255, 0.95);
      }
      
      .song-info {
        flex: 1;
        display: flex;
        align-items: center;
        overflow: hidden;
        
        .song-index {
          width: 28px;
          height: 28px;
          text-align: center;
          line-height: 28px;
          font-size: 14px;
          color: #999;
          margin-right: 12px;
          border-radius: 50%;
          transition: all 0.3s ease;
          background-color: rgba(0, 0, 0, 0.02);
        }
        
        .song-cover {
          width: 48px;
          height: 48px;
          border-radius: 10px;
          margin-right: 14px;
          object-fit: cover;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          
          &::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.05) 100%);
            opacity: 0;
            transition: opacity 0.3s ease;
          }
        }
        
        .song-detail {
          flex: 1;
          min-width: 0;
          
          .song-name {
            font-size: 16px;
            color: #333;
            font-weight: 500;
            margin-bottom: 4px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            transition: all 0.2s ease;
            letter-spacing: 0.2px;
            position: relative;
            padding-right: 8px;
          }
          
          .song-artist {
            font-size: 14px;
            color: #888;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            letter-spacing: 0.1px;
            transition: color 0.2s ease;
          }
        }
      }
      
      .song-actions {
        margin-left: 12px;
        color: #666;
        transition: color 0.2s ease;
        
        .van-icon {
          padding: 8px;
          border-radius: 50%;
          transition: all 0.2s ease;
          
          &:hover {
            background-color: rgba(0, 0, 0, 0.05);
          }
        }
        
        .van-icon[name='play'] {
          color: #ff4d4f;
          transition: transform 0.2s ease;
          
          &:hover {
            transform: scale(1.1);
          }
        }
        
        .van-icon[name='pause'] {
          color: #ff4d4f;
          background-color: rgba(255, 77, 79, 0.1);
        }
      }
    }
  }
}

/* 播放列表 */
.playlist {
  padding: 16px;
  
  .playlist-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    
    .title {
      font-size: 17px;
      font-weight: 600;
      color: #333;
      display: flex;
      align-items: center;
      
      &::before {
        content: '';
        width: 4px;
        height: 18px;
        background-color: #ff4d4f;
        border-radius: 2px;
        margin-right: 8px;
      }
    }
    
    .actions {
      display: flex;
      align-items: center;
      color: #888;
      font-size: 14px;
      padding: 4px 10px;
      border-radius: 20px;
      background-color: rgba(0, 0, 0, 0.03);
      transition: all 0.2s ease;
      cursor: pointer;
      
      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
        color: #ff4d4f;
      }
      
      .van-icon {
        margin-left: 16px;
        margin-right: 4px;
      }
    }
  }
  
  .van-cell {
    &.active {
      background-color: rgba(255, 77, 79, 0.05);
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 24px;
        background-color: #ff4d4f;
        border-radius: 2px;
      }
      
      :deep(.van-cell__title) {
        color: #ff4d4f;
        font-weight: 500;
      }
    }
    
    .song-index {
      width: 24px;
      text-align: center;
      margin-right: 12px;
      color: #999;
    }
  }
}
</style>