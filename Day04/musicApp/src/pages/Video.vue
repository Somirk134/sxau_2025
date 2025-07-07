<template>
  <div class="video-page">
    <!-- 视频列表 -->
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <div 
          v-for="video in videoList" 
          :key="video.id" 
          class="video-item"
        >
          <!-- 视频播放器 -->
          <div class="video-player">
            <video 
              :src="video.url" 
              controls
              playsinline
              webkit-playsinline
              x5-playsinline
              x5-video-player-type="h5"
              x5-video-player-fullscreen="true"
              
              class="video-element"
              :data-video-id="video.id"
              @play="handleVideoPlay(video.id)"
              @error="handleVideoError"
            ></video>
            <div class="video-duration">{{ formatDuration(video.duration) }}</div>
          </div>
          
          <!-- 视频信息 -->
          <div class="video-info">
            <div class="user-info">
              <img :src="video.avatar" class="user-avatar">
              <div class="user-detail">
                <div class="username">{{ video.user }}</div>
                <div class="publish-time">{{ formatTimeAgo(video.time) }}</div>
              </div>
              <van-button 
                type="primary" 
                size="small" 
                round
                class="follow-btn"
                :class="{ 'followed': video.isFollowed }"
                @click="toggleFollow(video)"
              >
                {{ video.isFollowed ? '已关注' : '关注' }}
              </van-button>
            </div>
            
            <div class="video-desc">{{ video.description }}</div>
            
            <!-- 互动按钮 -->
            <div class="action-buttons">
              <div 
                class="action-btn"
                :class="{ 'active': video.isLiked }"
                @click="toggleLike(video)"
              >
                <van-icon :name="video.isLiked ? 'good-job' : 'good-job-o'" />
                <span class="action-text">{{ video.likes || 0 }}</span>
              </div>
              <div 
                class="action-btn"
                @click="openComment(video)"
              >
                <van-icon name="chat-o" />
                <span class="action-text">{{ video.comments || 0 }}</span>
              </div>
              <div class="action-btn">
                <van-icon name="star-o" />
                <span class="action-text">收藏</span>
              </div>
              <div class="action-btn">
                <van-icon name="share-o" />
                <span class="action-text">分享</span>
              </div>
            </div>
          </div>
        </div>
      </van-list>
    </van-pull-refresh>
    
    <!-- 评论弹窗 -->
    <van-popup
      v-model:show="showCommentPopup"
      position="bottom"
      round
      :style="{ height: '75%', borderRadius: '16px 16px 0 0' }"
      :close-on-click-overlay="false"
    >
      <div class="comment-popup">
        <!-- 顶部标题栏 -->
        <div class="popup-header">
          <div class="header-title">
            <span class="comment-count">{{ commentList.length }} 条评论</span>
          </div>
          <van-icon 
            name="cross" 
            class="close-icon" 
            @click="showCommentPopup = false" 
          />
        </div>
        
        <!-- 评论列表 -->
        <div class="comment-list">
          <div v-if="commentList.length === 0" class="empty-comment">
            <van-icon name="chat-o" class="empty-icon" />
            <p>暂无评论，快来抢沙发吧~</p>
          </div>
          
          <div v-else class="comment-scroll">
            <div 
              v-for="comment in commentList" 
              :key="comment.id" 
              class="comment-item"
            >
              <img :src="comment.avatar" class="comment-avatar">
              <div class="comment-content">
                <div class="comment-header">
                  <span class="comment-user">{{ comment.user }}</span>
                  <span class="comment-time">
                    {{ formatTimeAgo(comment.time) }}
                  </span>
                </div>
                <div class="comment-text">{{ comment.content }}</div>
                <div class="comment-actions">
                  <span 
                    class="action-btn"
                    :class="{ 'liked': comment.isLiked }"
                    @click.stop="toggleCommentLike(comment)"
                  >
                    <van-icon 
                      :name="comment.isLiked ? 'good-job' : 'good-job-o'" 
                      size="14" 
                      :color="comment.isLiked ? '#ff5f6d' : ''"
                    />
                    <span>{{ comment.likes || 0 }}</span>
                  </span>
                  <span 
                    class="action-btn" 
                    @click="replyComment(comment)"
                  >
                    <van-icon name="chat-o" size="14" />
                    <span>回复</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 评论输入框 -->
        <div class="comment-input-wrapper">
          <div class="input-container">
            <van-field
              v-model="newComment"
              type="textarea"
              rows="1"
              autosize
              maxlength="200"
              placeholder="有爱评论，说点好听的~"
              class="comment-input"
            >
              <template #button>
                <van-button 
                  size="small" 
                  type="primary" 
                  :disabled="!newComment.trim()"
                  @click="submitComment"
                  class="send-btn"
                  :class="{ 'active': newComment.trim() }"
                >
                  发送
                </van-button>
              </template>
            </van-field>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { showToast } from 'vant';
// 视频列表 - 只保留实际存在的视频文件
const videoList = ref([
  {
    id: 1,
    url: new URL('../resources/4e015e13fbc1df65ef344a672ec4491f.mp4', import.meta.url).href,
    user: 'DJ阿智',
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    description: '【劲爆DJ】超强电音现场，让你嗨到停不下来！🔥 #电音现场 #DJ音乐 #夜店风',
    duration: 180,
    time: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2小时前
    isLiked: false,
    likes: 1289,
    comments: 243,
    isFollowed: false,
    shares: 0
  },
  {
    id: 2,
    url: new URL('../resources/7ffaf95f2f1e3f34179d12fa3758a8ad.mp4', import.meta.url).href,
    user: 'DJ阿智',
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    description: '【车载必备】超强低音炮DJ，开车不犯困！🚗💨 #车载音乐 #DJ混音 #开车必备',
    duration: 210,
    time: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5小时前
    isLiked: false,
    likes: 987,
    comments: 156,
    isFollowed: false,
    shares: 0
  },
  {
    id: 3,
    url: new URL('../resources/cb64a36b03e5bfa3c67bb1e39ac9f3d0.mp4', import.meta.url).href,
    user: 'DJ阿智',
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    description: '【最新DJ】2023最火电音串烧，跟着节奏一起摇摆！🎵 #最新DJ #电音串烧 #夜店必备',
    duration: 240,
    time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1天前
    isLiked: false,
    likes: 1567,
    comments: 321,
    isFollowed: false,
    shares: 0
  }
]);

// 列表加载相关
const loading = ref(false);
const finished = ref(false);
const refreshing = ref(false);

// 评论相关
const showCommentPopup = ref(false);
const currentVideo = ref(null);
const newComment = ref('');
const commentList = ref([
  { 
    id: 1, 
    user: '用户A', 
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: '这个视频太棒了！', 
    time: new Date('2025-07-05 10:30:00'),
    likes: 15,
    isLiked: false
  },
  { 
    id: 2, 
    user: '用户B', 
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: '背景音乐是什么？求歌名~', 
    time: new Date('2025-07-05 11:15:00'),
    likes: 8,
    isLiked: true
  }
]);

// 格式化时间
const formatTimeAgo = (date) => {
  return formatDistanceToNow(new Date(date), { 
    addSuffix: true,
    locale: zhCN
  });
};

// 格式化视频时长
const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// 切换点赞状态
const toggleLike = (video) => {
  video.isLiked = !video.isLiked;
  if (video.isLiked) {
    video.likes++;
    showToast('点赞成功');
  } else {
    video.likes = Math.max(0, video.likes - 1);
    showToast('已取消点赞');
  }
};

// 切换关注状态
const toggleFollow = (video) => {
  video.isFollowed = !video.isFollowed;
  showToast(video.isFollowed ? '关注成功' : '已取消关注');
};

// 打开评论
const openComment = (video) => {
  currentVideo.value = video;
  showCommentPopup.value = true;
};

// 提交评论
const submitComment = () => {
  if (!newComment.value.trim()) {
    showToast('评论内容不能为空');
    return;
  }
  
  const comment = {
    id: Date.now(),
    user: '我',
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: newComment.value.trim(),
    time: new Date(),
    likes: 0,
    isLiked: false
  };
  
  // 添加到评论列表
  commentList.value.unshift(comment);
  
  // 更新视频的评论数
  if (currentVideo.value) {
    currentVideo.value.comments++;
  }
  
  // 清空输入框
  newComment.value = '';
  
  // 滚动到顶部
  setTimeout(() => {
    const list = document.querySelector('.comment-scroll');
    if (list) list.scrollTop = 0;
  }, 100);
  
  showToast('评论成功');
};

// 点赞/取消点赞评论
const toggleCommentLike = (comment) => {
  comment.isLiked = !comment.isLiked;
  if (comment.isLiked) {
    comment.likes = (comment.likes || 0) + 1;
    showToast('点赞成功');
  } else {
    comment.likes = Math.max(0, (comment.likes || 1) - 1);
    showToast('已取消点赞');
  }
};

// 回复评论
const replyComment = (comment) => {
  newComment.value = `回复 @${comment.user}: `;
  // 聚焦到输入框
  setTimeout(() => {
    const input = document.querySelector('.comment-input textarea');
    if (input) input.focus();
  }, 100);
};

// 处理视频播放
const handleVideoPlay = (videoId) => {
  console.log('Playing video:', videoId);
  // 暂停其他正在播放的视频
  const videos = document.querySelectorAll('video');
  videos.forEach(video => {
    if (parseInt(video.dataset.videoId) !== videoId) {
      video.pause();
    }
  });
};

// 处理视频加载错误
const handleVideoError = (e) => {
  console.error('视频加载失败:', e);
  showToast('视频加载失败，请稍后重试');
};

// 下拉刷新
const onRefresh = () => {
  // 清空列表数据
  videoList.value = [];
  // 重新加载数据
  loading.value = true;
  onLoad();
};

// 上拉加载更多
const onLoad = () => {
  // 禁用上拉加载更多，因为我们只显示固定的三个视频
  loading.value = false;
  finished.value = true;
};
</script>

<style scoped>
.video-page {
  background-color: #f8f8f8;
  min-height: 100vh;
  padding-bottom: 50px;
}

.video-page .video-item {
  background: #fff;
  margin-bottom: 10px;
  padding: 12px 0;
}

.video-page .video-player {
  position: relative;
  width: 100%;
  background: #000;
}

.video-page .video-player .video-element {
  width: 100%;
  height: auto;
  max-height: 75vh;
  display: block;
  background: #000;
}

.video-page .video-player .video-duration {
  position: absolute;
  right: 8px;
  bottom: 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 2px;
}

.video-page .video-info {
  padding: 12px 16px 0;
}

.video-page .video-info .user-info {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  position: relative;
}

.video-page .video-info .user-info .user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 10px;
}

.video-page .video-info .user-info .user-detail {
  flex: 1;
}

.video-page .video-info .user-info .user-detail .username {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-bottom: 2px;
}

.video-page .video-info .user-info .user-detail .publish-time {
  font-size: 12px;
  color: #999;
}

.video-page .video-info .user-info .follow-btn {
  height: 28px;
  line-height: 26px;
  padding: 0 12px;
  font-size: 12px;
  background: #fff;
  color: #ff5f6d;
  border: 1px solid #ff5f6d;
}

.video-page .video-info .user-info .follow-btn.followed {
  background: #f5f5f5;
  color: #666;
  border-color: #ddd;
}

.video-page .video-info .video-desc {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 12px;
  word-break: break-word;
}

.video-page .video-info .action-buttons {
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  border-top: 1px solid #f5f5f5;
  margin-top: 10px;
}

.video-page .video-info .action-buttons .action-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #666;
  font-size: 12px;
}

.video-page .video-info .action-buttons .action-btn i {
  font-size: 20px;
  margin-bottom: 4px;
}

.video-page .video-info .action-buttons .action-btn .action-text {
  font-size: 12px;
}

.video-page .video-info .action-buttons .action-btn.active {
  color: #ff5f6d;
}

/* 评论弹窗样式 - 与Cloud.vue保持一致 */
.comment-popup {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #f8f8f8;
}

.comment-popup .popup-header {
  position: relative;
  padding: 16px;
  text-align: center;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
}

.comment-popup .popup-header .header-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.comment-popup .popup-header .comment-count {
  color: #333;
  font-size: 15px;
  font-weight: 500;
}

.comment-popup .popup-header .close-icon {
  position: absolute;
  right: 16px;
  top: 16px;
  font-size: 18px;
  color: #666;
  padding: 4px;
}

.comment-popup .comment-list {
  flex: 1;
  overflow: hidden;
  background-color: #fff;
}

.comment-popup .comment-list .empty-comment {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60%;
  color: #999;
}

.comment-popup .comment-list .empty-comment .empty-icon {
  font-size: 48px;
  margin-bottom: 12px;
  color: #e0e0e0;
}

.comment-popup .comment-list .empty-comment p {
  font-size: 14px;
  margin: 0;
}

.comment-popup .comment-list .comment-scroll {
  height: 100%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px 16px;
}

.comment-popup .comment-list .comment-item {
  display: flex;
  padding: 12px 0;
  position: relative;
}

.comment-popup .comment-list .comment-item::after {
  content: '';
  position: absolute;
  left: 48px;
  right: 0;
  bottom: 0;
  height: 1px;
  background-color: #f5f5f5;
  transform: scaleY(0.5);
}

.comment-popup .comment-list .comment-item:last-child::after {
  display: none;
}

.comment-popup .comment-list .comment-item .comment-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 12px;
  flex-shrink: 0;
}

.comment-popup .comment-list .comment-item .comment-content {
  flex: 1;
  min-width: 0;
}

.comment-popup .comment-list .comment-item .comment-content .comment-header {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.comment-popup .comment-list .comment-item .comment-content .comment-header .comment-user {
  font-size: 14px;
  color: #333;
  font-weight: 500;
  margin-right: 8px;
}

.comment-popup .comment-list .comment-item .comment-content .comment-header .comment-time {
  font-size: 12px;
  color: #999;
}

.comment-popup .comment-list .comment-item .comment-content .comment-text {
  font-size: 15px;
  line-height: 1.5;
  color: #333;
  margin-bottom: 8px;
  word-break: break-word;
}

.comment-popup .comment-list .comment-item .comment-content .comment-actions {
  display: flex;
  align-items: center;
  margin-top: 6px;
}

.comment-popup .comment-list .comment-item .comment-content .comment-actions .action-btn {
  display: flex;
  align-items: center;
  margin-right: 20px;
  color: #666;
  font-size: 12px;
  transition: all 0.2s;
}

.comment-popup .comment-list .comment-item .comment-content .comment-actions .action-btn .van-icon {
  margin-right: 4px;
  transition: all 0.2s;
}

.comment-popup .comment-list .comment-item .comment-content .comment-actions .action-btn:active {
  opacity: 0.7;
  transform: scale(0.95);
}

.comment-popup .comment-list .comment-item .comment-content .comment-actions .action-btn.liked {
  color: #ff5f6d;
}

.comment-popup .comment-input-wrapper {
  background-color: #fff;
  padding: 8px 16px 16px;
  border-top: 1px solid #f0f0f0;
}

.comment-popup .comment-input-wrapper .input-container {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 20px;
  padding: 6px 12px;
}

.comment-popup .comment-input-wrapper .comment-input {
  flex: 1;
  background: transparent;
  padding: 0;
  margin-right: 8px;
}

.comment-popup .comment-input-wrapper .comment-input :deep(.van-field__control) {
  font-size: 14px;
  color: #333;
  max-height: 80px;
  min-height: 20px;
  line-height: 20px;
}

.comment-popup .comment-input-wrapper .send-btn {
  height: 32px;
  line-height: 30px;
  padding: 0 16px;
  border-radius: 16px;
  font-size: 13px;
  background-color: #f5f5f5;
  color: #999;
  border: none;
  transition: all 0.3s;
}

.comment-popup .comment-input-wrapper .send-btn:active {
  opacity: 0.8;
}

.comment-popup .comment-input-wrapper .send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.comment-popup .comment-input-wrapper .input-container {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 20px;
  padding: 6px 12px;
}

.comment-popup .comment-input-wrapper .comment-input {
  flex: 1;
  background: transparent;
  padding: 0;
  margin-right: 8px;
}

.comment-popup .comment-input-wrapper .comment-input :deep(.van-field__control) {
  font-size: 14px;
  color: #333;
  max-height: 80px;
  min-height: 20px;
  line-height: 20px;
}

.comment-popup .comment-input-wrapper .send-btn {
  height: 32px;
  line-height: 30px;
  padding: 0 16px;
  border-radius: 16px;
  font-size: 13px;
  background-color: #f5f5f5;
  color: #999;
  border: none;
  transition: all 0.3s;
}

.comment-popup .comment-input-wrapper .send-btn.active {
  background-color: #ff5f6d;
  color: #fff;
}
</style>