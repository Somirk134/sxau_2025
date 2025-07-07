<template>
    <div class="mine_parent">
        <!-- 头像部分 -->
        <div class="avatar">
            <!-- 左侧头像  用户 -->
            <div class="username">
                <!-- 头像 -->
                <div class="left">
                    <van-image round width="3rem" height="3rem"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD4UQFZsUZKUmQ4jK2Vq2w4boDokfoRakVnQ&s" />
                </div>
                <!-- 文字 -->
                <div class="right" style="margin-left: 10px;">
                    <div style="font-weight: bold;" font-size="14px" font-family="楷体">不吃香菜</div>
                    <div>
                        <van-button size="small" style="height: 20px;" plain type="default">Lv8.0</van-button>
                    </div>
                </div>
            </div>
            <!-- 右侧箭头 -->
            <div class="icon">
                <van-icon name="arrow" size="26" />
            </div>
        </div>

        <!-- 宫格部分 -->
        <div class="grid" style="margin-top: 20px;">
            <van-grid square :border="false">
                <van-grid-item icon-color="red" v-for="item in gridList" :key="item" :icon="item.icon"
                    :text="item.text" />
            </van-grid>
        </div>

        <!-- 我喜欢的音乐 -->
        <div class="music" @click="goToFavoriteSongs">
            <div class="left" style="display: flex;">
                <!-- 图标 -->
                <div class="icon">
                    <van-icon name="like" color="white" />
                </div>
                <!-- 我喜欢的音乐文字 -->
                <div class="text" style="margin-left: 10px;">
                    <div style="font-weight: bold; margin-bottom: 6px;">我喜欢的音乐</div>
                    <div style="color: #736d6d;font-size: 12px;">{{ favoriteCount }}首</div>
                </div>
            </div>
            <div class="right">
                <van-button size="mini" icon="fire" plain type="default" @click.stop="startHeartbeatMode" style="background:#f5f5f7;border:none;border-radius:16px;color:#222;font-weight:500;padding:0 14px;height:28px;">心动模式</van-button>
            </div>
        </div>

        <!-- 收藏歌单 -->
        <div class="card" style="margin-top: 10px;">
            <van-tabs v-model:active="active" animated color="red" background="#f4f4f4">
                <van-tab title="创建歌单" name="a">
                    <div class="tab">

                        <div class="top">
                            <div class="left" style="font-size: 12px; color: #736d6d;">
                                创建歌单（3个）
                            </div>

                            <div class="right">
                                <van-icon name="plus" color="#736d6d" size="18px"></van-icon>
                                <van-icon name="bars" color="#736d6d" size="18px" style="margin-left: 5px;"></van-icon>
                            </div>
                        </div>

                        <div class="bottom" v-for="item in playList" :key="item.id">
                            <div class="left">
                                <img width="45px" height="45px" :src="item.url" alt="">
                            </div>
                            <div class="right">
                               <div style="font-weight: bold;">{{item.name}}</div>
                               <div style="font-size: 12px; color: #736d6d; margin-top: 3px;">{{item.num}}首</div>
                            </div>
                        </div>

                    </div>
                </van-tab>
                <van-tab title="收藏歌单" name="b">
                    <div class="tab">
                        <div class="top">
                            <div class="left" style="font-size: 12px; color: #736d6d;">
                                收藏歌单（4个）
                            </div>
                            <div class="right">
                                <van-icon name="edit" color="#736d6d" size="18px"></van-icon>
                            </div>
                        </div>
                        <div class="bottom" v-for="item in collectedPlayList" :key="item.id">
                            <div class="left">
                                <img width="45px" height="45px" :src="item.url" alt="">
                            </div>
                            <div class="right">
                               <div style="font-weight: bold;">{{item.name}}</div>
                               <div style="font-size: 12px; color: #736d6d; margin-top: 3px;">{{item.num}}首</div>
                            </div>
                        </div>
                    </div>
                </van-tab>
                <van-tab title="歌单助手" name="c">
                    <div class="tab" style="padding: 10px;">
                        <!-- 推荐歌单区域 -->
                        <div class="recommended-playlists">
                            <van-list>
                                <van-card
                                    v-for="item in recommendedPlayList"
                                    :key="item.id"
                                    :thumb="item.url"
                                    :title="item.name"
                                    :desc="item.desc"
                                    class="playlist-card"
                                    style="margin-bottom: 12px; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);"
                                >
                                    <template #footer>
                                        <div style="font-size: 12px; color: #736d6d;">
                                            <van-icon name="play-circle" size="14" style="margin-right: 4px;" />{{ Math.floor(Math.random() * 500) + 100 }}首
                                        </div>
                                    </template>
                                    <van-icon name="arrow" size="18" style="position: absolute; right: 15px; top: 50%; transform: translateY(-50%); color: #999;" />
                                </van-card>
                            </van-list>
                        </div>
                    </div>
                </van-tab>
            </van-tabs>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import img01 from '@/resources/01.jpg'
import img02 from '@/resources/02.jpg'
import img03 from '@/resources/03.jpg'
import img04 from '@/resources/04.jpg'
const router = useRouter()
const favoriteCount = ref(8) // 我喜欢的音乐数量

// 跳转到我喜欢的音乐页面
const goToFavoriteSongs = () => {
  router.push('/favorite-songs')
}

// 开始心动模式
const startHeartbeatMode = () => {
  showToast('开始心动模式')
  // 这里可以添加心动模式的逻辑
}

// 定义一个创建歌单的数组
// 收藏歌单数据 - 使用导入的本地图片
const collectedPlayList = ref([
  { id: 101, url: img01, name: '华语经典', num: '45' },
  { id: 102, url: img02, name: '摇滚现场', num: '32' },
  { id: 103, url: img03, name: '电子氛围', num: '28' },
  { id: 104, url: img04, name: '爵士午后', num: '18' }
]);

// 推荐歌单数据 - 使用导入的本地图片
const recommendedPlayList = ref([
  { id: 201, url: img01, name: '夏日清凉', desc: '适合夏天的清爽旋律' },
  { id: 202, url: img02, name: '学习专注', desc: '提高专注力的轻音乐' }
]);

// 创建歌单数据
const playList = ref([
  { id: 1, url: "https://imgs.699pic.com/images/324/809/301.jpg!list1x.v2", name: '90后回忆录', num: '30' },
  { id: 2, url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3qjREyXn_YZjoABfbHNnORxA-WfyvWTSfwg&s", name: '抖音热曲', num: '50' },
  { id: 3, url: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/artistic-album-cover-design-template-d12ef0296af80b58363dc0deef077ecc_screen.jpg?ts=1735798846", name: '新晋华语', num: '150' }
]);
//声明一个宫格数组
const gridList = ref([
    { id: 1, icon: 'shop', text: '本地音乐' },
    { id: 2, icon: 'shop-collect', text: '云盘' },
    { id: 3, icon: 'goods-collect', text: '已购' },
    { id: 4, icon: 'play-circle', text: '最近播放' },
    { id: 5, icon: 'friends', text: '我的关注' },
    { id: 6, icon: 'star', text: '收藏和赞' },
    { id: 7, icon: 'volume', text: '我的博客' },
    { id: 8, icon: 'music', text: '音乐应用' },
]);

// 声明一个active变量
const active = ref('a')

</script>

<style lang="less" scoped>


.mine_parent {
    height: calc(100vh - 32px);
    background-color: #f4f4f4;
    padding: 10px;

    // 歌单助手样式
    .playlist-card {
        &:hover {
            transform: translateY(-3px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.12);
        }
        transition: all 0.3s ease;
    }

    // 头像样式
    .avatar {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .username {
            display: flex;
        }
    }

    //宫格样式
    .grid {
        border-radius: 10px;
        overflow: hidden;
    }

    // 我喜欢的音乐样式
    .music {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background-color: #fff;
        border-radius: 12px;
        margin: 10px 0;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        cursor: pointer;
        
        &:active {
            transform: scale(0.98);
            background-color: #f9f9f9;
        }
        
        .left {
            display: flex;
            align-items: center;
            flex: 1;
            
            .icon {
                width: 48px;
                height: 48px;
                display: flex;
                justify-content: center;
                align-items: center;
                background: linear-gradient(135deg, #ff4d4f 0%, #ff7a45 100%);
                border-radius: 8px;
                color: #fff;
                font-size: 20px;
            }
            
            .text {
                margin-left: 12px;
                
                div:first-child {
                    font-size: 15px;
                    font-weight: 500;
                    color: #333;
                    margin-bottom: 4px;
                }
                
                div:last-child {
                    font-size: 12px;
                    color: #999;
                }
            }
        }
        
        .right {
            .van-button {
                height: 28px;
                line-height: 26px;
                border-radius: 14px;
                font-size: 12px;
                padding: 0 12px;
                background: #f5f5f7;
                border: none;
                color: #333;
                font-weight: 500;
                
                .van-icon {
                    margin-right: 2px;
                    color: #ff4d4f;
                }
                
                &:active {
                    opacity: 0.8;
                }
            }
        }
    }

    // 收藏歌单样式
    .card {
        background-color: #fff;

        .tab {
            padding: 5px;

            .top {
                padding: 10px;
                display: flex;
                justify-content: space-between;
            }
            .bottom, .recommend {
                            display: flex;
                            margin-top: 15px;
                            padding-bottom: 15px;
                            border-bottom: 1px solid #f5f5f5;

                            .left {
                                position: relative;

                                img {
                                    border-radius: 8px;
                                    object-fit: cover;
                                }
                            }

                            .right {
                                margin-left: 10px;
                                flex: 1;
                                overflow: hidden;

                                div:first-child {
                                    white-space: nowrap;
                                    overflow: hidden;
                                    text-overflow: ellipsis;
                                }
                            }
                        }

                        .category-grid {
                            margin-top: 10px;

                            .van-grid-item {
                                background-color: #f7f7f7;
                                border-radius: 8px;
                                padding: 10px 0;
                                margin-bottom: 10px;
                            }
                        }
        }
    }

    .heart-mode-btn {
        background: #f5f5f7 !important;
        border: none !important;
        border-radius: 16px !important;
        color: #222 !important;
        font-weight: 500;
        padding: 0 14px !important;
        height: 28px !important;
        display: flex;
        align-items: center;
        box-shadow: none !important;
        transition: background 0.2s;
    }
    .heart-mode-btn .van-icon {
        color: #ff4d4f !important;
        font-size: 16px !important;
        margin-right: 4px;
    }
    .heart-mode-btn:hover {
        background: #ececec !important;
    }
}
</style>