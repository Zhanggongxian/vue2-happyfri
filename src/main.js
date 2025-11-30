import Vue from 'vue'
import VueRouter from 'vue-router'
import routes from './router/router'
import store from './store/'
import ajax from './config/ajax'
import './style/common'
import './config/rem'

Vue.use(VueRouter)
const router = new VueRouter({
	routes
})

// 路由守卫 - 检查用户登录状态
router.beforeEach((to, from, next) => {
  // 定义需要登录才能访问的路由
  const protectedRoutes = ['/start', '/home', '/item', '/score', '/questionbank', '/questionpractice', '/usercenter'];
  
  // 检查是否访问受保护路由
  if (protectedRoutes.includes(to.path)) {
    // 检查用户是否已登录
    const currentUser = localStorage.getItem('happyfri_current_user');
    if (currentUser) {
      next();
    } else {
      // 未登录则跳转到登录页面
      next('/');
    }
  } else {
    // 不需要登录的路由直接通过
    next();
  }
})

new Vue({
	router,
	store,
}).$mount('#app')