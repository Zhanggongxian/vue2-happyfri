<template>
  <div class="login_container">
    <div class="login_box">
      <h2 class="login_title">用户{{ isLogin ? '登录' : '注册' }}</h2>
      
      <div class="input_group">
        <input 
          type="text" 
          v-model="username" 
          placeholder="请输入用户名"
          class="input_text"
        />
      </div>
      
      <div class="input_group">
        <input 
          type="password" 
          v-model="password" 
          placeholder="请输入密码（至少6位）"
          class="input_text"
        />
      </div>
      
      <div class="input_group" v-if="!isLogin">
        <input 
          type="password" 
          v-model="confirmPassword" 
          placeholder="请确认密码"
          class="input_text"
        />
      </div>
      
      <p class="error_msg" v-if="errorMsg">{{ errorMsg }}</p>
      
      <button class="submit_btn" @click="handleSubmit">{{ isLogin ? '登录' : '注册' }}</button>
      
      <div class="switch_mode" @click="switchMode">
        {{ isLogin ? '没有账号？立即注册' : '已有账号？立即登录' }}
      </div>
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex';

export default {
  name: 'Login',
  data() {
    return {
      isLogin: true,
      username: '',
      password: '',
      confirmPassword: '',
      errorMsg: ''
    };
  },
  methods: {
    ...mapMutations(['SET_USER_INFO']),
    
    switchMode() {
      this.isLogin = !this.isLogin;
      this.errorMsg = '';
      this.confirmPassword = '';
    },
    
    validateForm() {
      // 清除之前的错误信息
      this.errorMsg = '';
      
      // 验证用户名
      if (!this.username.trim()) {
        this.errorMsg = '请输入用户名';
        return false;
      }
      
      // 验证密码长度
      if (this.password.length < 6) {
        this.errorMsg = '密码长度至少为6位';
        return false;
      }
      
      // 注册时验证两次密码是否一致
      if (!this.isLogin && this.password !== this.confirmPassword) {
        this.errorMsg = '两次输入的密码不一致';
        return false;
      }
      
      return true;
    },
    
    handleSubmit() {
      if (!this.validateForm()) {
        return;
      }
      
      if (this.isLogin) {
        this.login();
      } else {
        this.register();
      }
    },
    
    login() {
      // 从localStorage获取用户数据
      const users = JSON.parse(localStorage.getItem('happyfri_users') || '[]');
      const user = users.find(u => u.username === this.username && u.password === this.password);
      
      if (user) {
        // 登录成功
        const userInfo = {
          username: user.username,
          id: user.id
        };
        this.SET_USER_INFO(userInfo);
        localStorage.setItem('happyfri_current_user', JSON.stringify(userInfo));
        this.$router.push('/start');
      } else {
        this.errorMsg = '用户名或密码错误';
      }
    },
    
    register() {
      // 从localStorage获取用户数据
      const users = JSON.parse(localStorage.getItem('happyfri_users') || '[]');
      
      // 检查用户名是否已存在
      if (users.some(u => u.username === this.username)) {
        this.errorMsg = '用户名已存在，请更换用户名';
        return;
      }
      
      // 创建新用户
      const newUser = {
        id: Date.now(), // 使用时间戳作为简单的ID
        username: this.username,
        password: this.password
      };
      
      // 保存用户数据
      users.push(newUser);
      localStorage.setItem('happyfri_users', JSON.stringify(users));
      
      // 自动登录新用户
      const userInfo = {
        username: newUser.username,
        id: newUser.id
      };
      this.SET_USER_INFO(userInfo);
      localStorage.setItem('happyfri_current_user', JSON.stringify(userInfo));
      this.$router.push('/start');
    }
  },
  created() {
    document.body.style.backgroundImage = 'url(../../images/1-1.jpg)';
  }
};
</script>

<style lang="less" scoped>
.login_container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem 1rem;
  
  .login_box {
    background-color: rgba(255, 255, 255, 0.95);
    border-radius: 0.8rem;
    padding: 2rem 1.5rem;
    width: 100%;
    max-width: 24rem;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
    
    .login_title {
      text-align: center;
      color: #313131;
      margin-bottom: 2rem;
      font-weight: normal;
    }
    
    .input_group {
      margin-bottom: 1.5rem;
      
      .input_text {
        width: 100%;
        height: 3rem;
        padding: 0 1rem;
        border: 1px solid #ddd;
        border-radius: 0.4rem;
        font-size: 1rem;
        transition: border-color 0.3s;
        
        &:focus {
          border-color: #4a90e2;
        }
      }
    }
    
    .error_msg {
      color: #e74c3c;
      font-size: 0.85rem;
      margin-bottom: 1rem;
      min-height: 1rem;
    }
    
    .submit_btn {
      width: 100%;
      height: 3rem;
      background-color: #4a90e2;
      color: white;
      border: none;
      border-radius: 0.4rem;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
      
      &:hover {
        background-color: #357abd;
      }
    }
    
    .switch_mode {
      text-align: center;
      margin-top: 1.5rem;
      color: #4a90e2;
      font-size: 0.9rem;
      cursor: pointer;
      
      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>