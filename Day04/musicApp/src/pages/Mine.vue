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
                    <div style="font-weight: bold;" font-size="14px" font-family="楷体">可乐不加冰</div>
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
        <div class="music">
            <div class="left" style="display: flex;">
                <!-- 图标 -->
                <div class="icon">
                    <van-icon name="like" color="white" />
                </div>
                <!-- 我喜欢的音乐文字 -->
                <div class="text" style="margin-left: 10px;">
                    <div style="font-weight: bold; margin-bottom: 6px;">我喜欢的音乐</div>
                    <div style="color: #736d6d;font-size: 12px; ">518首</div>
                </div>
            </div>
            <div class="right">
                <van-button size="mini" icon="fire" plain type="default" style="background:#f5f5f7;border:none;border-radius:16px;color:#222;font-weight:500;padding:0 14px;height:28px;">心动模式</van-button>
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
                        111
                    </div>
                </van-tab>
                <van-tab title="歌单助手" name="c">
                    <div class="tab">111</div>
                </van-tab>
            </van-tabs>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
//定义一个创建歌单的数组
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
        margin-top: 16px;
        background-color: #fff;
        border-radius: 10px;
        padding: 16px 18px;
        .icon {
            width: 44px;
            height: 44px;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #ff4d4f;
            border-radius: 8px;
            background-image: url(https://imgs.699pic.com/images/500/678/419.jpg!list1x.v2);
            background-size: cover;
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
            .bottom {
                padding: 10px;
                display: flex;
                .left {
                    margin-right: 10px;
                    img {
                        border-radius: 5px;
                    }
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