<template>
  <div class="user_center_container">
    <div class="user_info_card">
      <h2 class="page_title">个人中心</h2>
      
      <div class="info_section">
        <h3 class="section_title">用户信息</h3>
        <div class="info_item">
          <span class="info_label">用户名：</span>
          <span class="info_value" v-if="!editingUsername">{{ currentUser.username }}</span>
          <div class="edit_input_group" v-else>
            <input 
              type="text" 
              v-model="tempUsername" 
              class="input_text"
              placeholder="请输入新用户名"
            />
            <button class="btn_confirm" @click="confirmUsernameChange">确认</button>
            <button class="btn_cancel" @click="cancelEditUsername">取消</button>
          </div>
          <button class="btn_edit" v-if="!editingUsername" @click="startEditUsername">修改</button>
        </div>
      </div>
      
      <div class="info_section">
        <h3 class="section_title">修改密码</h3>
        <div class="password_form">
          <div class="input_group">
            <input 
              type="password" 
              v-model="oldPassword" 
              class="input_text"
              placeholder="请输入旧密码"
            />
          </div>
          <div class="input_group">
            <input 
              type="password" 
              v-model="newPassword" 
              class="input_text"
              placeholder="请输入新密码（至少6位）"
            />
          </div>
          <div class="input_group">
            <input 
              type="password" 
              v-model="confirmNewPassword" 
              class="input_text"
              placeholder="请确认新密码"
            />
          </div>
          <p class="error_msg" v-if="passwordError">{{ passwordError }}</p>
          <button class="btn_change_password" @click="changePassword">修改密码</button>
        </div>
      </div>
      
      <button class="btn_logout" @click="logout">退出登录</button>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex';

export default {
  name: 'UserCenter',
  data() {
    return {
      editingUsername: false,
      tempUsername: '',
      oldPassword: '',
      newPassword: '',
      confirmNewPassword: '',
      passwordError: ''
    };
  },
  computed: {
    ...mapState(['currentUser'])
  },
  methods: {
    ...mapMutations(['SET_USER_INFO']),
    
    startEditUsername() {
      this.editingUsername = true;
      this.tempUsername = this.currentUser.username;
    },
    
    cancelEditUsername() {
      this.editingUsername = false;
      this.tempUsername = '';
    },
    
    confirmUsernameChange() {
      if (!this.tempUsername.trim()) {
        alert('用户名不能为空');
        return;
      }
      
      // 检查新用户名是否已被使用
      const users = JSON.parse(localStorage.getItem('happyfri_users') || '[]');
      const existingUser = users.find(u => u.username === this.tempUsername && u.id !== this.currentUser.id);
      
      if (existingUser) {
        alert('用户名已被使用，请更换');
        return;
      }
      
      // 更新用户数据
      const updatedUsers = users.map(u => {
        if (u.id === this.currentUser.id) {
          return { ...u, username: this.tempUsername };
        }
        return u;
      });
      
      localStorage.setItem('happyfri_users', JSON.stringify(updatedUsers));
      
      // 更新当前用户信息
      const updatedUserInfo = {
        ...this.currentUser,
        username: this.tempUsername
      };
      
      this.SET_USER_INFO(updatedUserInfo);
      localStorage.setItem('happyfri_current_user', JSON.stringify(updatedUserInfo));
      
      this.editingUsername = false;
      alert('用户名修改成功');
    },
    
    changePassword() {
      // 清除错误信息
      this.passwordError = '';
      
      // 验证表单
      if (!this.oldPassword) {
        this.passwordError = '请输入旧密码';
        return;
      }
      
      if (this.newPassword.length < 6) {
        this.passwordError = '新密码长度至少为6位';
        return;
      }
      
      if (this.newPassword !== this.confirmNewPassword) {
        this.passwordError = '两次输入的新密码不一致';
        return;
      }
      
      // 获取用户数据
      const users = JSON.parse(localStorage.getItem('happyfri_users') || '[]');
      const user = users.find(u => u.id === this.currentUser.id);
      
      // 验证旧密码
      if (user.password !== this.oldPassword) {
        this.passwordError = '旧密码错误';
        return;
      }
      
      // 更新密码
      const updatedUsers = users.map(u => {
        if (u.id === this.currentUser.id) {
          return { ...u, password: this.newPassword };
        }
        return u;
      });
      
      localStorage.setItem('happyfri_users', JSON.stringify(updatedUsers));
      
      // 重置表单
      this.oldPassword = '';
      this.newPassword = '';
      this.confirmNewPassword = '';
      
      alert('密码修改成功');
    },
    
    logout() {
      if (confirm('确定要退出登录吗？')) {
        // 清除用户状态
        this.SET_USER_INFO(null);
        localStorage.removeItem('happyfri_current_user');
        this.$router.push('/');
      }
    }
  },
  beforeRouteEnter(to, from, next) {
    // 检查用户是否已登录
    const currentUser = localStorage.getItem('happyfri_current_user');
    if (!currentUser) {
      next('/');
    } else {
      next();
    }
  },
  created() {
    document.body.style.backgroundImage = 'url(../../images/1-1.jpg)';
  }
};
</script>

<style lang="less" scoped>
.user_center_container {
  padding: 1.5rem;
  min-height: 100vh;
  
  .user_info_card {
    background-color: rgba(255, 255, 255, 0.95);
    border-radius: 0.8rem;
    padding: 2rem;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
    
    .page_title {
      text-align: center;
      color: #313131;
      margin-bottom: 2rem;
      font-weight: normal;
    }
    
    .info_section {
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid #eee;
      
      &:last-child {
        border-bottom: none;
      }
      
      .section_title {
        color: #555;
        margin-bottom: 1rem;
        font-size: 1.1rem;
        font-weight: normal;
      }
      
      .info_item {
        display: flex;
        align-items: center;
        margin-bottom: 1rem;
        
        .info_label {
          width: 6rem;
          color: #666;
        }
        
        .info_value {
          flex: 1;
          color: #333;
        }
        
        .edit_input_group {
          flex: 1;
          display: flex;
          gap: 0.5rem;
          
          .input_text {
            flex: 1;
            height: 2.5rem;
            padding: 0 0.8rem;
            border: 1px solid #ddd;
            border-radius: 0.4rem;
          }
        }
        
        .btn_edit,
        .btn_confirm,
        .btn_cancel {
          padding: 0.5rem 1rem;
          border-radius: 0.4rem;
          border: none;
          cursor: pointer;
          font-size: 0.9rem;
        }
        
        .btn_edit {
          background-color: #4a90e2;
          color: white;
        }
        
        .btn_confirm {
          background-color: #2ecc71;
          color: white;
        }
        
        .btn_cancel {
          background-color: #95a5a6;
          color: white;
        }
      }
      
      .password_form {
        
        .input_group {
          margin-bottom: 1rem;
          
          .input_text {
            width: 100%;
            height: 2.5rem;
            padding: 0 0.8rem;
            border: 1px solid #ddd;
            border-radius: 0.4rem;
          }
        }
        
        .error_msg {
          color: #e74c3c;
          font-size: 0.85rem;
          margin-bottom: 1rem;
          min-height: 1rem;
        }
        
        .btn_change_password {
          width: 100%;
          height: 2.5rem;
          background-color: #f39c12;
          color: white;
          border: none;
          border-radius: 0.4rem;
          cursor: pointer;
          font-size: 1rem;
        }
      }
    }
    
    .btn_logout {
      width: 100%;
      height: 2.5rem;
      background-color: #e74c3c;
      color: white;
      border: none;
      border-radius: 0.4rem;
      cursor: pointer;
      font-size: 1rem;
      margin-top: 1rem;
    }
  }
}
</style>