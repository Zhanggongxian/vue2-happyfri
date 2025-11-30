<template>
  <div class="question-bank-container">
    <div class="header">
      <h1>题库刷题</h1>
      <p>选择您要练习的题库，开始您的学习之旅</p>
    </div>
    
    <div class="bank-list">
      <div 
        v-for="bank in questionBanks" 
        :key="bank.id"
        class="bank-item"
        @click="enterBank(bank.id)"
      >
        <div class="bank-info">
          <h2>{{ bank.name }}</h2>
          <p>{{ bank.description }}</p>
          <div class="bank-stats">
            <span>题目数量：{{ bank.questionCount }}</span>
            <span>完成进度：{{ bank.completedCount }}/{{ bank.questionCount }}</span>
          </div>
        </div>
        
        <div class="progress-bar">
          <div 
            class="progress-fill"
            :style="{ width: (bank.completedCount / bank.questionCount) * 100 + '%' }"
          ></div>
        </div>
        
        <div class="enter-btn">
          <span>进入刷题</span>
          <i class="arrow-right"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getQuestionBanks } from '../../config/questionBank';

export default {
  name: 'QuestionBank',
  data() {
    return {
      questionBanks: []
    };
  },
  mounted() {
    this.loadQuestionBanks();
  },
  methods: {
    loadQuestionBanks() {
      this.questionBanks = getQuestionBanks();
    },
    enterBank(bankId) {
      this.$router.push({ path: `/questionBank/${bankId}/question/1` });
    }
  }
};
</script>

<style scoped>
.question-bank-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.header h1 {
  font-size: 32px;
  color: #333;
  margin-bottom: 10px;
}

.header p {
  font-size: 16px;
  color: #666;
}

.bank-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.bank-item {
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.bank-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
}

.bank-info h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 10px;
}

.bank-info p {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.bank-stats {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: #666;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  margin-top: 15px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #4CAF50;
  transition: width 0.3s ease;
}

.enter-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: #4CAF50;
  color: #fff;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: background-color 0.3s ease;
}

.enter-btn:hover {
  background-color: #45a049;
}

.arrow-right {
  width: 0;
  height: 0;
  border-left: 5px solid #fff;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
}

@media (max-width: 768px) {
  .question-bank-container {
    padding: 10px;
  }
  
  .header h1 {
    font-size: 24px;
  }
  
  .header p {
    font-size: 14px;
  }
  
  .bank-item {
    padding: 15px;
  }
  
  .bank-info h2 {
    font-size: 20px;
  }
  
  .bank-stats {
    flex-direction: column;
    gap: 5px;
  }
  
  .enter-btn {
    position: static;
    margin-top: 15px;
    width: fit-content;
  }
}
</style>
