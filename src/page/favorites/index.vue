<template>
  <div class="favorites-container">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <i class="arrow-left"></i>
        返回个人中心
      </button>
      <h1>我的收藏</h1>
      <p>共收藏 {{ favorites.length }} 道题目</p>
    </div>
    
    <!-- 返回主界面按钮 -->
    <div class="back-home-btn-container">
      <button class="back-home-btn" @click="goBackHome">
        <i class="home-icon"></i>
        返回主界面
      </button>
    </div>
    
    <div class="favorites-content">
      <div v-if="favorites.length === 0" class="empty-state">
        <i class="empty-icon"></i>
        <p>您还没有收藏任何题目</p>
      </div>
      
      <div v-else class="favorites-list">
        <div 
          v-for="question in favorites" 
          :key="question.id"
          class="favorite-item"
        >
          <div class="question-content">
            <h3>题目 {{ question.id }}</h3>
            <p>{{ question.content }}</p>
          </div>
          
          <div class="question-actions">
            <button 
              class="remove-btn" 
              @click="removeFavorite(question.id)"
            >
              <i class="remove-icon"></i>
              取消收藏
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Favorites',
  data() {
    return {
      favorites: []
    };
  },
  mounted() {
    this.loadFavorites();
  },
  methods: {
    // 加载收藏的题目
    loadFavorites() {
      this.favorites = this.$store.state.favorites || [];
    },
    
    // 取消收藏
    removeFavorite(questionId) {
      if (confirm('确定要取消收藏这道题目吗？')) {
        this.$store.dispatch('removeFavorite', questionId);
        this.loadFavorites(); // 重新加载收藏列表
        alert('已取消收藏');
      }
    },
    
    // 返回个人中心
    goBack() {
      this.$router.push('/profile');
    },
    
    // 返回主界面
    goBackHome() {
      this.$router.push('/home');
    }
  }
};
</script>

<style scoped>
.favorites-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 15px;
}

.back-btn {
  background-color: #666;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.3s ease;
}

.back-btn:hover {
  background-color: #555;
}

.header h1 {
  font-size: 24px;
  color: #333;
  margin: 0;
}

.header p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* 返回主界面按钮样式 */
.back-home-btn-container {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 1rem;
}

.back-home-btn {
  background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.back-home-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.home-icon {
  width: 16px;
  height: 16px;
}

.favorites-content {
  max-width: 800px;
  margin: 0 auto;
}

/* 空状态样式 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.empty-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 20px;
  background-color: #ccc;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #fff;
}

.empty-state p {
  font-size: 16px;
  color: #666;
  margin: 0;
}

/* 收藏列表样式 */
.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.favorite-item {
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
}

.question-content {
  flex: 1;
}

.question-content h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.question-content p {
  font-size: 16px;
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.question-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.remove-btn {
  background-color: #F44336;
  color: #fff;
  border: none;
  padding: 6px 12px;
  border-radius: 15px;
  font-size: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 3px;
  transition: all 0.3s ease;
}

.remove-btn:hover {
  transform: translateY(-2px);
}

.remove-icon {
  width: 12px;
  height: 12px;
}

@media (max-width: 768px) {
  .favorites-container {
    padding: 10px;
  }
  
  .header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .header h1 {
    font-size: 20px;
  }
  
  .favorite-item {
    flex-direction: column;
    align-items: stretch;
  }
  
  .question-actions {
    flex-direction: row;
    justify-content: flex-end;
  }
}
</style>
