<template>
  <div class="wrong-questions-container">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <i class="arrow-left"></i>
        返回个人中心
      </button>
      <h1>错题本</h1>
      <p>共收录 {{ wrongQuestions.length }} 道错题</p>
    </div>
    
    <!-- 返回主界面按钮 -->
    <div class="back-home-btn-container">
      <button class="back-home-btn" @click="goBackHome">
        <i class="home-icon"></i>
        返回主界面
      </button>
    </div>
    
    <div class="wrong-questions-content">
      <div v-if="wrongQuestions.length === 0" class="empty-state">
        <i class="empty-icon"></i>
        <p>您还没有错题</p>
      </div>
      
      <div v-else class="wrong-questions-list">
        <div 
          v-for="question in wrongQuestions" 
          :key="question.id"
          class="wrong-question-item"
        >
          <div class="question-content">
            <h3>题目 {{ question.id }}</h3>
            <p>{{ question.content }}</p>
            
            <div class="question-details">
              <div class="options">
                <h4>选项：</h4>
                <ul>
                  <li v-for="(option, index) in question.options" :key="index">
                    {{ String.fromCharCode(65 + index) }}. {{ option }}
                  </li>
                </ul>
              </div>
              
              <div class="answer">
                <h4>正确答案：</h4>
                <p>{{ String.fromCharCode(65 + question.answer) }}</p>
              </div>
              
              <div class="analysis">
                <h4>解析：</h4>
                <p>{{ question.analysis }}</p>
              </div>
            </div>
          </div>
          
          <div class="question-actions">
            <button 
              class="remove-btn" 
              @click="removeWrongQuestion(question.id)"
            >
              <i class="remove-icon"></i>
              移除错题
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WrongQuestions',
  data() {
    return {
      wrongQuestions: []
    };
  },
  mounted() {
    this.loadWrongQuestions();
  },
  methods: {
    // 加载错题
    loadWrongQuestions() {
      this.wrongQuestions = this.$store.state.wrongQuestions || [];
    },
    
    // 移除错题
    removeWrongQuestion(questionId) {
      if (confirm('确定要移除这道错题吗？')) {
        this.$store.dispatch('removeWrongQuestion', questionId);
        this.loadWrongQuestions(); // 重新加载错题列表
        alert('已移除错题');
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
.wrong-questions-container {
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

.wrong-questions-content {
  max-width: 1000px;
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

/* 错题列表样式 */
.wrong-questions-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.wrong-question-item {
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

.question-content > p {
  font-size: 16px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 20px;
}

.question-details {
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 15px;
}

.options h4,
.answer h4,
.analysis h4 {
  font-size: 14px;
  color: #333;
  margin-bottom: 8px;
}

.options ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.options li {
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.answer p,
.analysis p {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.4;
}

.answer {
  margin: 15px 0;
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
  .wrong-questions-container {
    padding: 10px;
  }
  
  .header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .header h1 {
    font-size: 20px;
  }
  
  .wrong-question-item {
    flex-direction: column;
    align-items: stretch;
  }
  
  .question-actions {
    flex-direction: row;
    justify-content: flex-end;
  }
}
</style>
