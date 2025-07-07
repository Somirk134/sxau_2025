<template>
  <div class="cloud-page">
    <!-- 顶部导航 -->
    <div class="nav-bar">
      <div class="title">云村</div>
    </div>
    
    <!-- 发布弹窗 -->
    <van-popup 
      v-model:show="showPublishPopup" 
      position="bottom" 
      round
      :style="{ height: '50%' }"
    >
      <div class="publish-popup">
        <div class="popup-header">
          <h3>发表动态</h3>
          <van-icon name="cross" @click="showPublishPopup = false" />
        </div>
        <div class="popup-content">
          <van-field
            v-model="newMoment.content"
            type="textarea"
            placeholder="分享你的音乐心情..."
            :autosize="{ minHeight: 100 }"
            maxlength="300"
            show-word-limit
          />
          <div class="upload-area" @click="triggerFileInput">
            <van-uploader 
              v-model="fileList"
              :max-count="1"
              :after-read="afterRead"
              :before-read="beforeRead"
              style="display: none;"
              ref="uploader"
            />
            <van-icon name="plus" size="24px" />
            <span>添加图片</span>
          </div>
          <div class="preview-image" v-if="newMoment.image">
            <img :src="newMoment.image" alt="预览" />
            <van-icon name="cross" class="remove-image" @click="removeImage" />
          </div>
        </div>
        <div class="popup-footer">
          <van-button 
            type="primary" 
            block 
            round
            :loading="isLoading"
            :disabled="!newMoment.content.trim() || isLoading"
            @click="publishMoment"
          >
            {{ isLoading ? '发布中...' : '发布' }}
          </van-button>
        </div>
      </div>
    </van-popup>

    <!-- 内容区域 -->
    <div class="content">
      <!-- 推荐动态 -->
      <div class="section">
        <div class="section-header">
          <h3>推荐动态</h3>
        </div>
        
        <!-- 动态卡片 -->
        <div class="moment-card" v-for="item in moments" :key="item.id">
          <!-- 用户信息 -->
          <div class="user-info">
            <img :src="item.user.avatar" class="avatar">
            <div class="user-meta">
              <div class="username">{{ item.user.name }}</div>
              <div class="time">{{ formatTime(item.time) }}</div>
            </div>
          </div>
          
          <!-- 动态内容 -->
          <div class="moment-content">
            {{ item.content }}
          </div>
          
          <!-- 动态图片 -->
          <div class="moment-image" v-if="item.image">
            <img :src="item.image" alt="动态图片">
          </div>
          
          <!-- 互动按钮 -->
          <div class="action-buttons">
            <div class="action-buttons-inner">
              <div 
                class="action-btn" 
                :class="{ 'active': item.isLiked }"
                @click="toggleLike(item)"
              >
                <van-icon :name="item.isLiked ? 'like' : 'like-o'" />
                <span class="action-text">{{ item.likes }}</span>
              </div>
              <div 
                class="action-btn"
                @click="openComment(item)"
              >
                <van-icon name="chat-o" />
                <span class="action-text">{{ item.comments }}</span>
              </div>
              <div class="action-btn">
                <van-icon name="share-o" />
                <span class="action-text">分享</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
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
            <div class="comment-item" v-for="comment in commentList" :key="comment.id">
              <img 
                :src="'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40'" 
                class="comment-avatar"
              >
              <div class="comment-content">
                <div class="comment-header">
                  <span class="comment-user">{{ comment.user }}</span>
                  <span class="comment-time">
                    {{ formatDistanceToNow(new Date(comment.time), { addSuffix: true }) }}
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
                  <span class="action-btn" @click="replyComment(comment)">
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
    
    <!-- 底部播放栏 -->
    <div class="player-bar">
      <div class="song-info">
        <div class="song-name">歌曲名称</div>
        <div class="singer">歌手名</div>
      </div>
      <div class="player-controls">
        <van-icon name="play-circle" class="play-btn" />
      </div>
    </div>
    
    <!-- 悬浮发布按钮 -->
    <div class="float-publish" @click="showPublishPopup = true">
      <van-icon name="plus" />
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue';
import { formatDistanceToNow } from 'date-fns';
import { showToast } from 'vant';
import avatar1 from '@/resources/头像.jpg'
import avatar2 from '@/resources/头像02.jpg'
import img02 from '@/resources/02.jpg'
import img03 from '@/resources/03.jpg'

// 发布弹窗相关
const showPublishPopup = ref(false);
const fileList = ref([]);
const uploader = ref(null);
const isLoading = ref(false);
const newMoment = ref({
  content: '',
  image: ''
});

// 触发文件选择
const triggerFileInput = () => {
  if (newMoment.value.image) return; // 如果已经有图片，不再触发选择
  uploader.value.chooseFile();
};

// 文件读取前
const beforeRead = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
  const maxSize = 5 * 1024 * 1024; // 5MB
  
  // 检查文件类型
  if (!validTypes.includes(file.type)) {
    showToast('只支持 JPG/PNG/GIF 格式的图片');
    return false;
  }
  
  // 检查文件大小
  if (file.size > maxSize) {
    showToast('图片大小不能超过 5MB');
    return false;
  }
  
  return true;
};

// 文件读取后
const afterRead = async (file) => {
  try {
    isLoading.value = true;
    
    // 如果是多文件上传，取第一个文件
    const imgFile = Array.isArray(file) ? file[0] : file;
    
    // 压缩图片（如果是大图）
    const compressedImg = await compressImage(imgFile);
    
    // 这里实际项目中应该上传到服务器
    // 模拟上传延迟
    await new Promise(resolve => setTimeout(resolve, 800));
    
    newMoment.value.image = compressedImg;
    showToast('图片上传成功');
  } catch (error) {
    console.error('图片处理失败:', error);
    showToast('图片处理失败，请重试');
  } finally {
    isLoading.value = false;
  }
};

// 图片压缩
const compressImage = (file) => {
  return new Promise((resolve) => {
    // 如果图片小于1MB，不压缩
    if (file.size < 1024 * 1024) {
      resolve(file.content);
      return;
    }
    
    const img = new Image();
    img.src = file.content;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // 设置最大尺寸
      const MAX_WIDTH = 800;
      const MAX_HEIGHT = 800;
      let width = img.width;
      let height = img.height;
      
      // 计算缩放比例
      if (width > height) {
        if (width > MAX_WIDTH) {
          height *= MAX_WIDTH / width;
          width = MAX_WIDTH;
        }
      } else {
        if (height > MAX_HEIGHT) {
          width *= MAX_HEIGHT / height;
          height = MAX_HEIGHT;
        }
      }
      
      // 设置canvas尺寸并绘制图片
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      
      // 转换为base64
      const compressedBase64 = canvas.toDataURL('image/jpeg', 0.8);
      resolve(compressedBase64);
    };
    
    img.onerror = () => {
      // 如果压缩失败，返回原始图片
      resolve(file.content);
    };
  });
};

// 移除图片
const removeImage = () => {
  newMoment.value.image = '';
  fileList.value = [];
};

// 发布动态
const publishMoment = async () => {
  if (!newMoment.value.content.trim()) {
    showToast('请输入动态内容');
    return;
  }
  
  try {
    isLoading.value = true;
    
    // 模拟网络请求延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPost = {
      id: Date.now(),
      user: {
        name: '我',
        avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=50y50'
      },
      content: newMoment.value.content,
      image: newMoment.value.image || '',
      likes: 0,
      comments: 0,
      time: new Date(),
      isLiked: false
    };
    
    // 添加到动态列表顶部
    moments.value.unshift(newPost);
    
    // 重置表单
    newMoment.value = { content: '', image: '' };
    fileList.value = [];
    showPublishPopup.value = false;
    
    showToast('发布成功');
  } catch (error) {
    console.error('发布失败:', error);
    showToast('发布失败，请重试');
  } finally {
    isLoading.value = false;
  }
};

// 评论弹窗相关
const showCommentPopup = ref(false);
const currentMoment = ref(null);
const newComment = ref('');
const commentList = ref([
  { 
    id: 1, 
    user: '用户A', 
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: '这首歌很好听！', 
    time: new Date('2025-07-05 10:30:00'),
    likes: 15,
    isLiked: false
  },
  { 
    id: 2, 
    user: '用户B', 
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: '我也喜欢这首歌~', 
    time: new Date('2025-07-05 11:15:00'),
    likes: 8,
    isLiked: true
  },
  { 
    id: 3, 
    user: '用户C', 
    avatar: 'https://p1.music.126.net/6y-UleORITEDbvrOLV0Q8A==/5639395138885805.jpg?param=40y40',
    content: '推荐听一下这个歌手的其他作品', 
    time: new Date('2025-07-05 12:00:00'),
    likes: 3,
    isLiked: false
  }
]);

// 点赞动态
const toggleLike = (moment) => {
  moment.isLiked = !moment.isLiked;
  moment.likes += moment.isLiked ? 1 : -1;
  // 这里可以添加实际的点赞API调用
  showToast(moment.isLiked ? '已点赞' : '已取消点赞');
};

// 打开评论弹窗
const openComment = (moment) => {
  currentMoment.value = moment;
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
  
  // 更新动态的评论数
  if (currentMoment.value) {
    currentMoment.value.comments++;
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

// 模拟数据
const moments = ref([
  {
    id: 1,
    user: {
      name: '音乐达人',
      avatar: avatar1
    },
    content: '今天听到一首超好听的歌，推荐给大家！',
    image: img02,
    likes: 128,
    comments: 32,
    time: new Date(Date.now() - 1000 * 60 * 30), // 30分钟前
    isLiked: false
  },
  {
    id: 2,
    user: {
      name: '音乐爱好者',
      avatar: avatar2
    },
    content: '分享一首最近单曲循环的歌，歌词写得真好~',
    image: img03,
    likes: 89,
    comments: 15,
    time: new Date(Date.now() - 1000 * 60 * 120) // 2小时前
  }
]);

// 格式化时间
const formatTime = (time) => {
  return formatDistanceToNow(time, { addSuffix: true });
};
</script>

<style lang="less" scoped>
/* 评论弹窗样式 */
.comment-popup {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #f8f8f8;
  
  .popup-header {
    position: relative;
    padding: 16px;
    text-align: center;
    background-color: #fff;
    border-bottom: 1px solid #f0f0f0;
    
    .header-title {
      font-size: 16px;
      font-weight: 600;
      color: #333;
    }
    
    .comment-count {
      color: #333;
      font-size: 15px;
      font-weight: 500;
    }
    
    .close-icon {
      position: absolute;
      right: 16px;
      top: 16px;
      font-size: 18px;
      color: #666;
      padding: 4px;
    }
  }
  
  .comment-list {
    flex: 1;
    overflow: hidden;
    background-color: #fff;
    
    .empty-comment {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 60%;
      color: #999;
      
      .empty-icon {
        font-size: 48px;
        margin-bottom: 12px;
        color: #e0e0e0;
      }
      
      p {
        font-size: 14px;
        margin: 0;
      }
    }
    
    .comment-scroll {
      height: 100%;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      padding: 12px 16px;
    }
    
    .comment-item {
      display: flex;
      padding: 12px 0;
      position: relative;
      
      &::after {
        content: '';
        position: absolute;
        left: 48px;
        right: 0;
        bottom: 0;
        height: 1px;
        background-color: #f5f5f5;
        transform: scaleY(0.5);
      }
      
      &:last-child::after {
        display: none;
      }
      
      .comment-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        margin-right: 12px;
        flex-shrink: 0;
      }
      
      .comment-content {
        flex: 1;
        min-width: 0;
        
        .comment-header {
          display: flex;
          align-items: center;
          margin-bottom: 4px;
          
          .comment-user {
            font-size: 14px;
            color: #333;
            font-weight: 500;
            margin-right: 8px;
          }
          
          .comment-time {
            font-size: 12px;
            color: #999;
          }
        }
        
        .comment-text {
          font-size: 15px;
          line-height: 1.5;
          color: #333;
          margin-bottom: 8px;
          word-break: break-word;
        }
        
        .comment-actions {
          display: flex;
          align-items: center;
          margin-top: 6px;
          
          .action-btn {
            display: flex;
            align-items: center;
            margin-right: 20px;
            color: #666;
            font-size: 12px;
            transition: all 0.2s;
            
            .van-icon {
              margin-right: 4px;
              transition: all 0.2s;
            }
            
            &:active {
              opacity: 0.7;
              transform: scale(0.95);
            }
            
            &.liked {
              color: #ff5f6d;
            }
          }
        }
      }
    }
  }
  
  .comment-input-wrapper {
    background-color: #fff;
    padding: 8px 16px 16px;
    border-top: 1px solid #f0f0f0;
    
    .input-container {
      display: flex;
      align-items: center;
      background-color: #f5f5f5;
      border-radius: 20px;
      padding: 6px 12px;
    }
    
    .comment-input {
      flex: 1;
      background: transparent;
      padding: 0;
      margin-right: 8px;
      
      :deep(.van-field__control) {
        font-size: 14px;
        color: #333;
        max-height: 80px;
        min-height: 20px;
        line-height: 20px;
      }
    }
    
    .send-btn {
      height: 32px;
      line-height: 30px;
      padding: 0 16px;
      border-radius: 16px;
      font-size: 13px;
      background-color: #f5f5f5;
      color: #999;
      border: none;
      transition: all 0.3s;
      
      &.active {
        background-color: #ff5f6d;
        color: #fff;
      }
    }
  }
}


/* 互动按钮样式 */
.action-buttons {
  margin-top: 12px;
  padding: 8px 0;
  border-top: 1px solid #f5f5f5;
  
  .action-buttons-inner {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
  
  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #666;
    font-size: 12px;
    cursor: pointer;
    padding: 4px 12px;
    border-radius: 4px;
    transition: all 0.2s;
    
    &:active {
      background-color: #f5f5f5;
    }
    
    .van-icon {
      margin-right: 4px;
      font-size: 20px;
    }
    
    .action-text {
      font-size: 12px;
    }
    
    &.active {
      color: #ff5f6d;
      
      .van-icon {
        color: #ff5f6d;
      }
    }
  }
}


.cloud-page {
  padding: 0 0 60px;
  min-height: 100vh;
  background-color: #f7f8fa;
  color: #333;
}

// 导航栏
.nav-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 15px;
  background-color: #fff;
  border-bottom: 1px solid #f0f0f0;
  
  .title {
    font-size: 18px;
    font-weight: 500;
  }
}

// 内容区域
.content {
  padding: 15px;
}

// 分区标题
.section {
  margin-bottom: 20px;
  
  .section-header {
    margin-bottom: 15px;
    
    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
    }
  }
}

// 动态卡片
.moment-card {
  background: #fff;
  border-radius: 12px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
  
  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 12px;
    
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      margin-right: 10px;
    }
    
    .user-meta {
      .username {
        font-size: 15px;
        font-weight: 500;
        margin-bottom: 2px;
      }
      
      .time {
        font-size: 12px;
        color: #999;
      }
    }
  }
  
  .moment-content {
    font-size: 15px;
    line-height: 1.5;
    margin-bottom: 12px;
  }
  
  .moment-image {
    width: 100%;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 12px;
    
    img {
      width: 100%;
      display: block;
    }
  }
  
  .moment-actions {
    display: flex;
    padding-top: 12px;
    border-top: 1px solid #f5f5f5;
    
    .action-btn {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      background: none;
      border: none;
      color: #666;
      font-size: 13px;
      padding: 5px 0;
      
      .van-icon {
        margin-right: 4px;
        font-size: 16px;
      }
    }
  }
}

// 悬浮发布按钮
.float-publish {
  position: fixed;
  right: 20px;
  bottom: 80px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff5f6d, #ff8a78);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(255, 95, 109, 0.3);
  z-index: 99;
  
  &:active {
    transform: scale(0.95);
  }
}

// 发布弹窗
.publish-popup {
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
  
  .popup-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px;
    border-bottom: 1px solid #f5f5f5;
    margin-bottom: 16px;
    
    h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 500;
    }
    
    .van-icon {
      font-size: 18px;
      color: #999;
    }
  }
  
  .popup-content {
    flex: 1;
    overflow-y: auto;
    
    .upload-area {
      margin-top: 16px;
      border: 1px dashed #ddd;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      color: #999;
      cursor: pointer;
      
      &:active {
        background-color: #f9f9f9;
      }
      
      .van-icon {
        display: block;
        margin: 0 auto 8px;
      }
    }
    
    .preview-image {
      position: relative;
      margin-top: 16px;
      width: 100%;
      height: 200px;
      border-radius: 8px;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      
      .remove-image {
        position: absolute;
        top: 8px;
        right: 8px;
        background: rgba(0, 0, 0, 0.5);
        color: #fff;
        border-radius: 50%;
        padding: 4px;
      }
    }
  }
  
  .popup-footer {
    padding-top: 16px;
    border-top: 1px solid #f5f5f5;
  }
}

// 底部播放栏
.player-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
  
  .song-info {
    flex: 1;
    overflow: hidden;
    
    .song-name {
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    
    .singer {
      font-size: 12px;
      color: #999;
    }
  }
  
  .play-btn {
    font-size: 24px;
    color: #ff4e4e;
  }
}
</style>