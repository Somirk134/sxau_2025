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
                <van-button size="mini" icon="fire"  plain type="default">心动模式</van-button>
            </div>
        </div>

        <!-- 收藏歌单 -->
        <div class="card" style="margin-top: 10px;">
            <van-tabs v-model:active="active" animated color="red" background="#f4f4f4">
                <van-tab title="创建歌单" name="a">
                </van-tab>
                <van-tab title="收藏歌单" name="b">
                </van-tab>
                <van-tab title="歌单助手" name="c">
                </van-tab>
            </van-tabs>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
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
])  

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
        margin-top: 10px;
        background-color: #fff;
        height: 50px;
        border-radius: 5px;

        .icon {
            width: 50px;
            height: 50px;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: gray;
            border-radius: 5px;
            background-image: url(https://imgs.699pic.com/images/500/678/419.jpg!list1x.v2);
            background-size: 100%;
        }
    }

    // 收藏歌单样式
    .card {
       background-color: #fff;
       
    }
}
</style>