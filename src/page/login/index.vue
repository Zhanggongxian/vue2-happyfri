<template>
  <div class="login_container">
    <div class="login_box">
      <h1 class="login_title">欢乐星期五</h1>
      
      <!-- 登录表单 -->
      <div v-if="isLogin" class="form_container">
        <h2>登录</h2>
        <form @submit.prevent="login">
          <div class="form_group">
            <label for="login_username">用户名</label>
            <input type="text" id="login_username" v-model="loginForm.username" required placeholder="请输入用户名">
          </div>
          <div class="form_group">
            <label for="login_password">密码</label>
            <input type="password" id="login_password" v-model="loginForm.password" required placeholder="请输入密码">
          </div>
          <button type="submit" class="submit_btn">登录</button>
        </form>
        <p class="switch_text">
          还没有账号？
          <span @click="switchMode" class="switch_link">立即注册</span>
        </p>
      </div>
      
      <!-- 注册表单 -->
      <div v-else class="form_container">
        <h2>注册</h2>
        <form @submit.prevent="register">
          <div class="form_group">
            <label for="register_username">用户名</label>
            <input type="text" id="register_username" v-model="registerForm.username" required placeholder="请输入用户名">
            <span v-if="registerError.username" class="error_msg">{{registerError.username}}</span>
          </div>
          <div class="form_group">
            <label for="register_password">密码</label>
            <input type="password" id="register_password" v-model="registerForm.password" required placeholder="请输入密码（至少6位）">
            <span v-if="registerError.password" class="error_msg">{{registerError.password}}</span>
          </div>
          <div class="form_group">
            <label for="register_confirm_password">确认密码</label>
            <input type="password" id="register_confirm_password" v-model="registerForm.confirmPassword" required placeholder="请再次输入密码">
            <span v-if="registerError.confirmPassword" class="error_msg">{{registerError.confirmPassword}}</span>
          </div>
          <button type="submit" class="submit_btn">注册</button>
        </form>
        <p class="switch_text">
          已有账号？
          <span @click="switchMode" class="switch_link">立即登录</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'login',
  data() {
    return {
      isLogin: true,
      loginForm: {
        username: '',
        password: ''
      },
      registerForm: {
        username: '',
        password: '',
        confirmPassword: ''
      },
      registerError: {
        username: '',
        password: '',
        confirmPassword: ''
      }
    }
  },
  methods: {
    switchMode() {
      this.isLogin = !this.isLogin;
      // 切换模式时清除错误信息
      this.registerError = {
        username: '',
        password: '',
        confirmPassword: ''
      };
    },
    
    login() {
      const { username, password } = this.loginForm;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      const user = users.find(u => u.username === username && u.password === password);
      
      if (user) {
        // 登录成功，保存用户信息到localStorage和store
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.$store.commit('SET_CURRENT_USER', user);
        
        // 跳转到开始页面
        this.$router.push('/start');
      } else {
        alert('用户名或密码错误！');
      }
    },
    
    register() {
      // 清除之前的错误信息
      this.registerError = {
        username: '',
        password: '',
        confirmPassword: ''
      };
      
      let isValid = true;
      const { username, password, confirmPassword } = this.registerForm;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // 校验用户名
      if (users.find(u => u.username === username)) {
        this.registerError.username = '用户名已存在！';
        isValid = false;
      }
      
      // 校验密码长度
      if (password.length < 6) {
        this.registerError.password = '密码至少需要6位！';
        isValid = false;
      }
      
      // 校验确认密码
      if (password !== confirmPassword) {
        this.registerError.confirmPassword = '两次输入的密码不一致！';
        isValid = false;
      }
      
      if (isValid) {
        // 注册成功，保存用户信息
        const newUser = {
          username,
          password
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // 自动登录
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        this.$store.commit('SET_CURRENT_USER', newUser);
        
        // 跳转到开始页面
        this.$router.push('/start');
      }
    }
  },
  
  created() {
    // 检查是否已有用户登录
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (currentUser) {
      this.$store.commit('SET_CURRENT_USER', currentUser);
      this.$router.push('/start');
    }
    
    // 初始化默认用户
    const defaultUsers = [
      { username: 'admin', password: '123456' },
      { username: 'user1', password: '123456' },
      { username: 'test', password: '123456' }
    ];
    
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    if (existingUsers.length === 0) {
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  }
}
</script>

<style lang="less" scoped>
.login_container {
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;
  box-sizing: border-box;
}

.login_box {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 1.5rem;
  padding: 2rem;
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.login_title {
  text-align: center;
  color: #667eea;
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: bold;
}

.form_container h2 {
  text-align: center;
  color: #333;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

.form_group {
  margin-bottom: 1.2rem;
}

.form_group label {
  display: block;
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.form_group input {
  width: 100%;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
}

.form_group input:focus {
  outline: none;
  border-color: #667eea;
}

.error_msg {
  display: block;
  color: #e74c3c;
  font-size: 0.7rem;
  margin-top: 0.3rem;
}

.submit_btn {
  width: 100%;
  padding: 0.8rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.3s ease;
  margin-bottom: 1rem;
}

.submit_btn:hover {
  opacity: 0.9;
}

.switch_text {
  text-align: center;
  color: #666;
  font-size: 0.8rem;
}

.switch_link {
  color: #667eea;
  cursor: pointer;
  text-decoration: underline;
}

.switch_link:hover {
  color: #764ba2;
}
</style>