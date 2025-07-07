import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    //我的页面路由
    {
      path: "/mine",
      name:"mine",
      component: () => import('@/pages/Mine.vue')
    },
    //发现页面的路由
       {
        // 路由路径
      path: "/discover",
      // 路由名称
      name: "discover",
      // 路由对应的vue页面
      component: () => import('@/pages/Discover.vue')
    },
    //云村路由
    {
      // 路由路径
      path: "/cloud",
      // 路由名称
      name: "cloud",
      // 路由对应的vue页面
      component: () => import('@/pages/Cloud.vue')
    },
    //视频页面路由
          {
        // 路由路径
      path: "/video",
      // 路由名称
      name: "video",
      // 路由对应的vue页面
      component: () => import('@/pages/Video.vue')
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    // 我喜欢的音乐页面
    {
      path: '/favorite-songs',
      name: 'favorite-songs',
      component: () => import('@/pages/FavoriteSongs.vue')
    },
  ],
})


// 全局路由守卫：确保刷新时显示我的页面
router.beforeEach((to, from, next) => {
  // 检测页面刷新（from路由为空）且目标不是我的页面时重定向
  if (from.matched.length === 0 && to.path !== '/mine') {
    next('/mine');
  } else {
    next();
  }
});

export default router
