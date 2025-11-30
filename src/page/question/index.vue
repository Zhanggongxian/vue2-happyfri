<template>
  <div class="question-container">
    <div class="header">
      <button class="back-btn" @click="goBack">
        <i class="arrow-left"></i>
        返回题库
      </button>
      <h1>{{ currentBank.name }}</h1>
      <p>题目 {{ currentQuestionIndex + 1 }} / {{ currentBank.questionCount }}</p>
    </div>
    
    <div class="question-content">
      <div class="question-header">
        <span class="question-number">第 {{ currentQuestionIndex + 1 }} 题</span>
        <div class="question-actions">
          <button 
            class="favorite-btn" 
            @click="toggleFavorite"
            :class="{ favorited: isFavorited }"
          >
            <i class="star-icon"></i>
            {{ isFavorited ? '已收藏' : '收藏' }}
          </button>
          <button 
            class="wrong-btn" 
            @click="addWrongQuestion"
          >
            <i class="wrong-icon"></i>
            加入错题本
          </button>
        </div>
      </div>
      
      <div class="question-text">
        {{ currentQuestion.content }}
      </div>
      
      <div class="options">
        <div 
          v-for="option in currentQuestion.options" 
          :key="option.id"
          class="option-item"
          :class="{ selected: selectedOption === option.id, correct: showAnswer && option.id === currentQuestion.answer, incorrect: showAnswer && selectedOption === option.id && option.id !== currentQuestion.answer }"
          @click="selectOption(option.id)"
        >
          <span class="option-label">{{ option.id }}</span>
          <span class="option-content">{{ option.content }}</span>
        </div>
      </div>
      
      <div v-if="showAnswer" class="answer-section">
        <h3>答案解析</h3>
        <p>{{ currentQuestion.analysis }}</p>
      </div>
    </div>
    
    <div class="action-buttons">
      <button 
        class="prev-btn" 
        @click="prevQuestion"
        :disabled="currentQuestionIndex === 0"
      >
        <i class="arrow-left"></i>
        上一题
      </button>
      
      <button 
        class="analysis-btn" 
        @click="toggleAnalysis"
      >
        {{ showAnswer ? '隐藏解析' : '显示解析' }}
      </button>
      
      <button 
        class="next-btn" 
        @click="nextQuestion"
        :disabled="currentQuestionIndex === currentBank.questionCount - 1"
      >
        下一题
        <i class="arrow-right"></i>
      </button>
    </div>
  </div>
</template>

<script>
import { getQuestionBank, updateBankProgress } from '../../config/questionBank';

export default {
  name: 'Question',
  data() {
    return {
      currentBank: null,
      currentQuestionIndex: 0,
      selectedOption: null,
      showAnswer: false,
      completedQuestions: []
    };
  },
  mounted() {
    this.loadQuestionBank();
    this.loadCompletedQuestions();
  },
  computed: {
    currentQuestion() {
      return this.currentBank ? this.currentBank.questions[this.currentQuestionIndex] : null;
    },
    isFavorited() {
      if (!this.currentQuestion || !this.$store.state.favorites) return false;
      return this.$store.state.favorites.some(fav => fav.id === this.currentQuestion.id);
    }
  },
  methods: {
    loadQuestionBank() {
      const bankId = this.$route.params.bankId;
      this.currentBank = getQuestionBank(bankId);
      
      // 从URL参数中获取题目索引
      const questionIndex = parseInt(this.$route.params.questionIndex) - 1;
      if (questionIndex >= 0 && questionIndex < this.currentBank.questionCount) {
        this.currentQuestionIndex = questionIndex;
      }
    },
    
    loadCompletedQuestions() {
      // 从localStorage中加载已完成的题目
      const completed = localStorage.getItem(`completedQuestions_${this.currentBank.id}`);
      this.completedQuestions = completed ? JSON.parse(completed) : [];
    },
    
    saveCompletedQuestions() {
      // 将已完成的题目保存到localStorage
      localStorage.setItem(`completedQuestions_${this.currentBank.id}`, JSON.stringify(this.completedQuestions));
      
      // 更新题库的完成进度
      updateBankProgress(this.currentBank.id, this.completedQuestions.length);
    },
    
    selectOption(optionId) {
      if (this.showAnswer) return; // 显示答案后不能再选择
      
      this.selectedOption = optionId;
      
      // 如果选择的是正确答案，将题目标记为已完成
      if (optionId === this.currentQuestion.answer) {
        const questionId = this.currentQuestion.id;
        if (!this.completedQuestions.includes(questionId)) {
          this.completedQuestions.push(questionId);
          this.saveCompletedQuestions();
        }
      } else {
        // 如果选择的是错误答案，并且开启了自动收集错题，则自动加入错题本
        if (this.$store.state.autoAddWrong) {
          this.$store.dispatch('addWrongQuestion', this.currentQuestion);
          alert('该题目已自动加入错题本');
        }
      }
    },
    
    // 切换收藏状态
    toggleFavorite() {
      if (this.isFavorited) {
        this.$store.dispatch('removeFavorite', this.currentQuestion.id);
        alert('已取消收藏');
      } else {
        this.$store.dispatch('addFavorite', this.currentQuestion);
        alert('收藏成功');
      }
    },
    
    // 手动加入错题本
    addWrongQuestion() {
      this.$store.dispatch('addWrongQuestion', this.currentQuestion);
      alert('已加入错题本');
    },
    
    toggleAnalysis() {
      this.showAnswer = !this.showAnswer;
    },
    
    prevQuestion() {
      if (this.currentQuestionIndex > 0) {
        this.currentQuestionIndex--;
        this.selectedOption = null;
        this.showAnswer = false;
        this.updateURL();
      }
    },
    
    nextQuestion() {
      if (this.currentQuestionIndex < this.currentBank.questionCount - 1) {
        this.currentQuestionIndex++;
        this.selectedOption = null;
        this.showAnswer = false;
        this.updateURL();
      }
    },
    
    updateURL() {
      this.$router.push({ 
        path: `/questionBank/${this.currentBank.id}/question/${this.currentQuestionIndex + 1}` 
      });
    },
    
    goBack() {
      this.$router.push({ path: '/questionBank' });
    }
  }
};
</script>

<style scoped>
.question-container {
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

.question-content {
  background-color: #fff;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto 40px;
}

.question-header {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.question-number {
  background-color: #4CAF50;
  color: #fff;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 14px;
}

.question-actions {
  display: flex;
  gap: 10px;
}

.favorite-btn, .wrong-btn {
  background-color: #FFC107;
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

.favorite-btn:hover, .wrong-btn:hover {
  transform: translateY(-2px);
}

.favorite-btn.favorited {
  background-color: #FF5722;
}

.wrong-btn {
  background-color: #F44336;
}

.star-icon, .wrong-icon {
  width: 12px;
  height: 12px;
}

.question-text {
  font-size: 18px;
  color: #333;
  margin-bottom: 30px;
  line-height: 1.5;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 30px;
}

.option-item {
  background-color: #f0f0f0;
  border: 2px solid transparent;
  border-radius: 10px;
  padding: 15px 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 15px;
}

.option-item:hover {
  background-color: #e0e0e0;
  border-color: #4CAF50;
}

.option-item.selected {
  background-color: #e8f5e8;
  border-color: #4CAF50;
}

.option-item.correct {
  background-color: #e8f5e8;
  border-color: #4CAF50;
}

.option-item.incorrect {
  background-color: #ffebee;
  border-color: #f44336;
}

.option-label {
  background-color: #4CAF50;
  color: #fff;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
}

.option-item.incorrect .option-label {
  background-color: #f44336;
}

.option-content {
  font-size: 16px;
  color: #333;
}

.answer-section {
  background-color: #f5f5f5;
  border-radius: 10px;
  padding: 20px;
  border-left: 5px solid #4CAF50;
}

.answer-section h3 {
  font-size: 18px;
  color: #333;
  margin-bottom: 10px;
}

.answer-section p {
  font-size: 16px;
  color: #666;
  line-height: 1.5;
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 800px;
  margin: 0 auto;
  gap: 15px;
  flex-wrap: wrap;
}

.prev-btn, .next-btn, .analysis-btn {
  background-color: #4CAF50;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 25px;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s ease;
}

.prev-btn:hover, .next-btn:hover, .analysis-btn:hover {
  background-color: #45a049;
  transform: translateY(-2px);
}

.prev-btn:disabled, .next-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
  transform: none;
}

.analysis-btn {
  background-color: #2196F3;
}

.analysis-btn:hover {
  background-color: #1976D2;
}

.arrow-left, .arrow-right {
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
}

.arrow-left {
  border-right: 5px solid #fff;
}

.arrow-right {
  border-left: 5px solid #fff;
}

@media (max-width: 768px) {
  .question-container {
    padding: 10px;
  }
  
  .header {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .header h1 {
    font-size: 20px;
  }
  
  .question-content {
    padding: 20px;
  }
  
  .question-text {
    font-size: 16px;
  }
  
  .option-item {
    padding: 12px 15px;
  }
  
  .option-content {
    font-size: 14px;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: stretch;
  }
  
  .prev-btn, .next-btn, .analysis-btn {
    justify-content: center;
  }
}
</style>
