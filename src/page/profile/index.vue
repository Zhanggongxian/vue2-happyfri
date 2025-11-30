<template>
  <div class="profile_container">
    <div class="profile_header">
      <h1 class="profile_title">个人中心</h1>
      <button class="logout_btn" @click="logout">退出登录</button>
    </div>
    
    <div class="profile_content">
      <!-- 用户信息展示 -->
      <div class="user_info_card">
        <h2>用户信息</h2>
        <div class="info_item">
          <label>用户名：</label>
          <span>{{currentUser.username}}</span>
        </div>
      </div>
      
      <!-- 修改用户名 -->
      <div class="edit_card">
        <h2>修改用户名</h2>
        <form @submit.prevent="updateUsername">
          <div class="form_group">
            <label for="new_username">新用户名</label>
            <input type="text" id="new_username" v-model="newUsername" required placeholder="请输入新用户名">
            <span v-if="usernameError" class="error_msg">{{usernameError}}</span>
          </div>
          <button type="submit" class="submit_btn">确认修改</button>
        </form>
      </div>
      
      <!-- 修改密码 -->
      <div class="edit_card">
        <h2>修改密码</h2>
        <form @submit.prevent="updatePassword">
          <div class="form_group">
            <label for="old_password">原密码</label>
            <input type="password" id="old_password" v-model="passwordForm.oldPassword" required placeholder="请输入原密码">
            <span v-if="passwordError.oldPassword" class="error_msg">{{passwordError.oldPassword}}</span>
          </div>
          <div class="form_group">
            <label for="new_password">新密码</label>
            <input type="password" id="new_password" v-model="passwordForm.newPassword" required placeholder="请输入新密码（至少6位）">
            <span v-if="passwordError.newPassword" class="error_msg">{{passwordError.newPassword}}</span>
          </div>
          <div class="form_group">
            <label for="confirm_new_password">确认新密码</label>
            <input type="password" id="confirm_new_password" v-model="passwordForm.confirmNewPassword" required placeholder="请再次输入新密码">
            <span v-if="passwordError.confirmNewPassword" class="error_msg">{{passwordError.confirmNewPassword}}</span>
          </div>
          <button type="submit" class="submit_btn">确认修改</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'profile',
  data() {
    return {
      currentUser: {},
      newUsername: '',
      usernameError: '',
      passwordForm: {
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      },
      passwordError: {
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      }
    }
  },
  
  methods: {
    logout() {
      if (confirm('确定要退出登录吗？')) {
        // 清除用户信息
        localStorage.removeItem('currentUser');
        this.$store.commit('SET_CURRENT_USER', null);
        
        // 跳转到登录页面
        this.$router.push('/');
      }
    },
    
    updateUsername() {
      this.usernameError = '';
      
      if (!this.newUsername.trim()) {
        this.usernameError = '用户名不能为空！';
        return;
      }
      
      // 检查用户名是否已存在
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.username === this.newUsername && u.username !== this.currentUser.username)) {
        this.usernameError = '用户名已存在！';
        return;
      }
      
      // 更新用户信息
      const updatedUsers = users.map(u => {
        if (u.username === this.currentUser.username) {
          return {
            ...u,
            username: this.newUsername
          };
        }
        return u;
      });
      
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      
      // 更新当前用户信息
      const updatedUser = {
        ...this.currentUser,
        username: this.newUsername
      };
      
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      this.$store.commit('SET_CURRENT_USER', updatedUser);
      
      this.currentUser = updatedUser;
      this.newUsername = '';
      
      alert('用户名修改成功！');
    },
    
    updatePassword() {
      // 清除之前的错误信息
      this.passwordError = {
        oldPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      };
      
      let isValid = true;
      const { oldPassword, newPassword, confirmNewPassword } = this.passwordForm;
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // 检查原密码是否正确
      const userIndex = users.findIndex(u => u.username === this.currentUser.username);
      if (users[userIndex].password !== oldPassword) {
        this.passwordError.oldPassword = '原密码错误！';
        isValid = false;
      }
      
      // 检查新密码长度
      if (newPassword.length < 6) {
        this.passwordError.newPassword = '密码至少需要6位！';
        isValid = false;
      }
      
      // 检查确认密码
      if (newPassword !== confirmNewPassword) {
        this.passwordError.confirmNewPassword = '两次输入的密码不一致！';
        isValid = false;
      }
      
      if (isValid) {
        // 更新密码
        users[userIndex].password = newPassword;
        localStorage.setItem('users', JSON.stringify(users));
        
        // 更新当前用户信息
        const updatedUser = {
          ...this.currentUser,
          password: newPassword
        };
        
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        this.$store.commit('SET_CURRENT_USER', updatedUser);
        
        this.currentUser = updatedUser;
        
        // 重置表单
        this.passwordForm = {
          oldPassword: '',
          newPassword: '',
          confirmNewPassword: ''
        };
        
        alert('密码修改成功！');
      }
    }
  },
  
  created() {
    // 检查用户是否登录
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (!currentUser) {
      this.$router.push('/');
      return;
    }
    
    this.currentUser = currentUser;
  }
}
</script>

<style lang="less" scoped>
.profile_container {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 1rem;
  box-sizing: border-box;
}

.profile_header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 1rem;
  padding: 1rem 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
}

.profile_title {
  color: #667eea;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
}

.logout_btn {
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.logout_btn:hover {
  opacity: 0.9;
}

.profile_content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.user_info_card,
.edit_card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
}

.user_info_card h2,
.edit_card h2 {
  color: #333;
  font-size: 1.2rem;
  margin-bottom: 1rem;
  font-weight: bold;
}

.info_item {
  display: flex;
  align-items: center;
  margin-bottom: 0.5rem;
}

.info_item label {
  color: #666;
  font-size: 0.9rem;
  margin-right: 0.5rem;
}

.info_item span {
  color: #333;
  font-size: 0.9rem;
  font-weight: 500;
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.submit_btn:hover {
  opacity: 0.9;
}
</style>