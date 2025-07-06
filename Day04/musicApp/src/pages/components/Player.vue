<template>
    <div class="container">
        <!-- box音乐播放器父容器 -->
        <div class="box">
            <!-- 左侧是图片和文字 -->
            <div class="left">
                <div id="face" >
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR730ZbJTSbxB84zJfqvdEmBs9wrvzsJ8JjkA&s"
                        alt="">
                </div>
                <div style="margin-left: 5px; font-family: '微软雅黑'; ">一程山水（毛不易）</div>
            </div>
            <!-- 右侧是音乐图标和按钮 -->
            <div class="right">
                <!-- 播放和暂停按钮 -->
                <div class="play_btn" @click="playStatus">
                    <van-icon v-if="!player" name="play-circle-o" size="28"></van-icon>
                    <van-icon v-else name="pause-circle-o" size="28"></van-icon>
                </div>
                <!-- 右侧图标 -->
                <div class="list_icon" style="margin-left: 5px;">
                    <van-icon name="bars" size="28"></van-icon>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
//控制按钮播放和暂停的变量
const player = ref(false);
// 控制图片暂停和播放变量
const toggle = ref(false)
//声明音频对象
let audio = ref(null);
//声明音频地址
const audiourl = "http://123.57.81.149/1.mp3"

// 控制播放状态
const playStatus = () => {
    player.value = !player.value;//切换播放状态
    if (!audio.value) {
        //首次点击初始化音频对象
        audio.value = new Audio(audiourl);
        //监听音频的播放和结束 自动停止
        audio.value.addEventListener('ended', () => {
            player.value = false;//播放结束后重置
        })
    }
    //控制音频播放/暂停
    if (player.value) {
        //播放音频
        audio.value.play()
    } else {
        //暂停音频
        audio.value.pause()
    }
    toggleplay();
}
//同步按钮和图片状态 点击暂停按钮图片暂停旋转 点击播放按钮图片继续旋转
const toggleplay = () => {
    toggle.value = !toggle.value;
    const face = document.getElementById('face');
    if (toggle.value) {
        // 播放时
        face.classList.add('play');
        face.classList.remove('paused');
    } else {
        // 暂停时
        face.classList.add('paused');
        face.classList.remove('play');
    }
}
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

            #face.play {
                animation: rotate 2s linear infinite;
            }

            #face.paused {
                //设置动画为暂停状态
                animation-play-state: paused;
            }

            #face>img {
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