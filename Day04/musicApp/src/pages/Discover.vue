<template>
    <div class="discover_parent">
        <!-- 顶部搜索栏 - 与Mine页面保持相同样式 -->
        <div class="search_header">
            <div class="search_box" @click="goToSearch">
                <van-icon name="search" size="16" color="#999" />
                <span class="search_placeholder">搜索音乐、歌手、歌词、用户</span>
            </div>
        </div>

        <!-- 轮播图区域 -->
        <div class="banner_section">
            <van-swipe class="banner_swipe" :autoplay="1500" indicator-color="#ff4d4f" :show-indicators="true" :loop="true">
                <van-swipe-item v-for="banner in bannerList" :key="banner.id" @click="handleBannerClick(banner)">
                    <img :src="banner.image" :alt="banner.title" class="banner_img" />
                    <div class="banner_overlay">
                        <div class="banner_title">{{ banner.title }}</div>
                        <div class="banner_desc">{{ banner.description }}</div>
                    </div>
                </van-swipe-item>
            </van-swipe>
        </div>

        <!-- 功能导航区域 -->
        <div class="nav_section">
            <div class="nav_container">
                <van-grid :column-num="5" :border="false" square>
                    <van-grid-item 
                        v-for="nav in navList" 
                        :key="nav.id" 
                        :icon="nav.icon" 
                        :text="nav.text"
                        :icon-color="nav.color" 
                        @click="handleNavClick(nav)"
                    />
                </van-grid>
            </div>
        </div>

        <!-- 推荐歌单区域 -->
        <div class="playlist_section">
            <div class="section_header">
                <span class="section_title">推荐歌单</span>
                <span class="section_more" @click="goToPlaylist">查看更多 &gt;</span>
            </div>
            <div class="playlist_container">
                <div 
                    class="playlist_card" 
                    v-for="item in playlist" 
                    :key="item.id"
                    @click="handleCardClick(item)"
                >
                    <div class="playlist_cover">
                        <img :src="item.cover" :alt="item.name" />
                        <div class="playlist_count">
                            <van-icon name="play-circle-o" size="12" />
                            <span>{{ formatPlayCount(item.playCount) }}</span>
                        </div>
                    </div>
                    <div class="playlist_name">{{ item.name }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

// 获取路由实例
const router = useRouter()

/**
 * 跳转到搜索页面
 */
const goToSearch = () => {
    console.log('跳转到搜索页面')
    // router.push('/search')
}

/**
 * 处理轮播图点击事件
 * @param {Object} banner - 被点击的轮播图数据
 */
const handleBannerClick = (banner) => {
    console.log('点击了轮播图:', banner.title)
}

/**
 * 处理导航项点击事件
 * @param {Object} nav - 被点击的导航项数据
 */
const handleNavClick = (nav) => {
    console.log('点击了导航:', nav.text)
    if (nav.path) {
        router.push(nav.path)
    }
}

/**
 * 跳转到歌单页面
 */
const goToPlaylist = () => {
    console.log('跳转到歌单页面')
    // router.push('/playlist')
}

/**
 * 处理歌单卡片点击
 * @param {Object} playlist - 歌单数据
 */
const handleCardClick = (playlist) => {
    console.log('点击了歌单:', playlist.name)
}

/**
 * 格式化播放量显示
 * @param {String|Number} count - 原始播放量
 * @returns {String} 格式化后的播放量
 */
const formatPlayCount = (count) => {
    if (typeof count === 'number') {
        return count > 10000 ? `${(count / 10000).toFixed(1)}万` : count
    }
    return count
}

// 轮播图数据
const bannerList = ref([
    {
        id: 1,
        title: '夏日音乐节',
        description: '清凉一夏，音乐狂欢',
        image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: 2,
        title: '华语新势力',
        description: '最新华语音乐推荐',
        image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: 3,
        title: '放松时刻',
        description: '轻音乐陪伴你的悠闲时光',
        image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80'
    },
    {
        id: 4,
        title: '经典老歌',
        description: '重温那些年的经典旋律',
        image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    },
    {
        id: 5,
        title: '电子音乐',
        description: '动感节奏，点燃激情',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    }
])

// 功能导航数据
const navList = ref([
    { id: 1, icon: 'calendar-o', text: '每日推荐', color: '#ff4d4f' },
    { id: 2, icon: 'music-o', text: '歌单', color: '#ff6b35' },
    { id: 3, icon: 'bar-chart-o', text: '排行榜', color: '#ff9f43' },
    { id: 4, icon: 'records', text: '电台', color: '#00d2d3' },
    { id: 5, icon: 'video-o', text: '直播', color: '#ff3838' }
])

// 推荐歌单数据
// 在 setup 外导入图片
import cover1 from '@/resources/01.jpg';
import cover2 from '@/resources/02.jpg';
import cover3 from '@/resources/03.jpg';
import cover4 from '@/resources/04.jpg';

const playlist = ref([
    {
        id: 1,
        name: '华语流行精选',
        cover: cover1,
        playCount: 12000
    },
    {
        id: 2,
        name: '治愈系轻音乐',
        cover: cover2,
        playCount: 34000
    },
    {
        id: 3,
        name: '经典老歌回忆',
        cover: 'https://topys-pic.oss-cn-shanghai.aliyuncs.com/attachments/1606/12/575d094728141.png',
        playCount: 21000
    },
    {
        id: 4,
        name: '欧美流行热歌',
        cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlaEasEGZHnKq9ieGNo_uOhLbx0fNrU98jqg&s',
        playCount: 18000
    },
    {
        id: 5,
        name: '轻音乐放松心情',
        cover: cover3,
        playCount: 25000
    },
    {
        id: 6,
        name: '90后青春回忆',
        cover: cover4,
        playCount: 32000
    }
])
</script>

<style lang="less" scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');

* {
    transition: all 0.3s ease;
}

.discover_parent {
    height: calc(100vh - 32px);
    background-color: #f4f4f4;
    padding: 10px;
    overflow-y: auto;
    box-sizing: border-box;
    font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

    /* 搜索栏样式 */
    .search_header {
        margin-bottom: 20px;
        padding: 0 5px;
        
        .search_box {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border-radius: 25px;
            height: 44px;
            display: flex;
            align-items: center;
            padding: 0 20px;
            font-size: 14px;
            color: #666;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            border: 1px solid rgba(0, 0, 0, 0.05);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: pointer;
            
            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
            }
            
            &:active {
                transform: translateY(0);
            }
            
            .van-icon {
                margin-right: 10px;
                color: #ff4d4f;
            }
            
            .search_placeholder {
                opacity: 0.8;
            }
        }
    }
    
    /* 轮播图样式 */
    .banner_section {
        margin-bottom: 16px;
        border-radius: 10px;
        overflow: hidden;
        background: #fff;
        
        .banner_swipe {
            height: 160px;
            border-radius: 10px;
            overflow: hidden;
            
            .van-swipe__indicators {
                bottom: 15px;
                left: auto;
                right: 15px;
                transform: none;
                
                .van-swipe__indicator {
                    width: 6px;
                    height: 6px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    margin: 0 3px;
                    
                    &--active {
                        width: 18px;
                        border-radius: 3px;
                        background: #ff4d4f;
                    }
                }
            }
        }
        
        .banner_swipe {
            height: 160px;
            border-radius: 16px;
            overflow: hidden;
            
            .van-swipe__indicators {
                bottom: 15px;
                left: auto;
                right: 15px;
                transform: none;
                
                .van-swipe__indicator {
                    width: 6px;
                    height: 6px;
                    background: rgba(255, 255, 255, 0.5);
                    opacity: 1;
                    margin: 0 3px;
                    transition: all 0.3s ease;
                    
                    &:hover {
                        transform: scale(1.2);
                    }
                    
                    &--active {
                        width: 18px;
                        border-radius: 3px;
                        background: #ff4d4f;
                    }
                }
            }
        }
        
        .banner_img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 8s ease;
        }
        
        .van-swipe-item:hover .banner_img {
            transform: scale(1.05);
        }
        
        .banner_overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 20px 25px;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.5) 60%, transparent 100%);
            color: #fff;
            transform: translateY(0);
            opacity: 1;
            transition: all 0.4s ease;
            
            .banner_title {
                font-size: 18px;
                font-weight: 600;
                margin-bottom: 6px;
                text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
                transform: translateY(0);
                transition: all 0.4s ease;
            }
            
            .banner_desc {
                font-size: 13px;
                opacity: 0.9;
                text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
                transform: translateY(0);
                transition: all 0.4s ease 0.1s;
            }
            
            /* 悬停时文字效果 */
            .van-swipe-item:hover & {
                padding-bottom: 25px;
                background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.6) 60%, transparent 100%);
                
                .banner_title {
                    transform: translateY(-5px);
                }
                
                .banner_desc {
                    transform: translateY(-5px);
                }
            }
        }
    }
    
    /* 导航区域样式 */
    .nav_section {
        background: rgba(255, 255, 255, 0.7);
        backdrop-filter: blur(10px);
        border-radius: 16px;
        padding: 15px 0;
        margin-bottom: 25px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.5);
        
        .nav_container {
            padding: 0 5px;
        }
        
        :deep(.van-grid-item__content) {
            padding: 12px 5px;
            border-radius: 12px;
            overflow: hidden;
            background: transparent;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            
            &:hover {
                transform: translateY(-5px);
                background: rgba(255, 255, 255, 0.8);
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
                
                .van-icon {
                    transform: scale(1.1);
                }
            }
            
            &:active {
                transform: translateY(-2px);
            }
        }
        
        :deep(.van-icon) {
            font-size: 26px;
            margin-bottom: 8px;
            transition: all 0.3s ease;
        }
        
        :deep(.van-grid-item__text) {
            font-size: 12px;
            font-weight: 500;
            color: #333;
            margin-top: 2px;
        }
    }
    
    /* 推荐歌单区域 */
    .playlist_section {
        background: #fff;
        border-radius: 10px;
        padding: 15px;
        margin-bottom: 16px;
        
        .section_header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            padding: 0 10px;
            
            .section_title {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                position: relative;
                padding-left: 12px;
                
                &::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 4px;
                    height: 16px;
                    background: #ff4d4f;
                    border-radius: 2px;
                }
            }
            
            .section_more {
                font-size: 12px;
                color: #999;
                display: flex;
                align-items: center;
                
                &::after {
                    content: '→';
                    margin-left: 2px;
                }
            }
        }
        
        .section_header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding: 0 5px;
            
            .section_title {
                font-size: 18px;
                font-weight: 600;
                color: #333;
                position: relative;
                padding-left: 12px;
                
                &::before {
                    content: '';
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 4px;
                    height: 16px;
                    background: linear-gradient(to bottom, #ff4d4f, #ff7875);
                    border-radius: 2px;
                }
            }
            
            .section_more {
                font-size: 12px;
                color: #999;
                display: flex;
                align-items: center;
                transition: all 0.3s ease;
                cursor: pointer;
                
                &:hover {
                    color: #ff4d4f;
                    transform: translateX(3px);
                }
                
                &::after {
                    content: '→';
                    margin-left: 2px;
                    transition: all 0.3s ease;
                }
                
                &:hover::after {
                    transform: translateX(3px);
                }
            }
        }
        
        .playlist_container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
        }
        
        .playlist_card {
            cursor: pointer;
            
            &:hover {
                .playlist_cover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
                    
                    &::after {
                        opacity: 1;
                    }
                    
                    .play_icon {
                        opacity: 1;
                        transform: scale(1) translate(-50%, -50%);
                    }
                }
                
                .playlist_name {
                    color: #ff4d4f;
                }
            }
            
            .playlist_cover {
                position: relative;
                width: 100%;
                padding-bottom: 100%;
                border-radius: 12px;
                overflow: hidden;
                margin-bottom: 10px;
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
                
                &::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent 50%);
                    opacity: 0.6;
                    transition: opacity 0.3s ease;
                }
                
                img {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.5s ease;
                }
                
                &:hover img {
                    transform: scale(1.05);
                }
                
                .play_icon {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: scale(0.8) translate(-50%, -50%);
                    width: 40px;
                    height: 40px;
                    background: rgba(255, 255, 255, 0.9);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    z-index: 2;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                    
                    .van-icon {
                        color: #ff4d4f;
                        font-size: 20px;
                        margin-left: 2px;
                    }
                }
                
                .playlist_count {
                    position: absolute;
                    top: 8px;
                    right: 8px;
                    background: rgba(0, 0, 0, 0.5);
                    backdrop-filter: blur(5px);
                    color: #fff;
                    font-size: 10px;
                    padding: 3px 8px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    z-index: 2;
                    transition: all 0.3s ease;
                    
                    .van-icon {
                        margin-right: 3px;
                        color: #fff;
                        font-size: 12px;
                    }
                }
                
                &:hover .playlist_count {
                    background: rgba(0, 0, 0, 0.7);
                }
            }

            .playlist_name {
                font-size: 13px;
                color: #333;
                padding: 0 5px;
                font-weight: 500;
                line-height: 1.4;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
                height: 36px;
                transition: color 0.3s ease;
            }
        }
    }
}

/* 添加全局滚动条样式 */
::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.05);
    border-radius: 3px;
}

::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 3px;
    
    &:hover {
        background: rgba(0, 0, 0, 0.3);
    }
}

/* 添加页面加载动画 */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

.banner_section,
.nav_section,
.playlist_section {
    animation: fadeIn 0.6s ease-out forwards;
    opacity: 0;
}

.nav_section {
    animation-delay: 0.1s;
}

.playlist_section {
    animation-delay: 0.2s;
}
</style>