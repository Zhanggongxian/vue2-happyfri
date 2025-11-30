<template>
  <div class="question_practice_container">
    <!-- 返回题库列表按钮 -->
    <div class="back_to_bank" @click="goBackToBank">返回题库列表</div>
    
    <div class="bank_title">{{currentBank ? currentBank.name : ''}}</div>
    
    <div class="question_container" v-if="currentQuestion">
      <div class="question_number">第 {{currentIndex + 1}} / {{totalQuestions}} 题</div>
      
      <div class="question_content">
        {{currentQuestion.question}}
      </div>
      
      <div class="options_list">
        <div 
          v-for="option in currentQuestion.options" 
          :key="option.id"
          class="option_item"
          :class="{ 
            'selected': selectedOption === option.id,
            'correct': showExplanation && option.id === currentQuestion.correctAnswer,
            'wrong': showExplanation && selectedOption === option.id && option.id !== currentQuestion.correctAnswer
          }"
          @click="selectOption(option.id)"
        >
          <span class="option_letter">{{getOptionLetter(option.id)}}</span>
          <span class="option_text">{{option.text}}</span>
        </div>
      </div>
      
      <!-- 解析部分 -->
      <div class="explanation" v-if="showExplanation">
        <div class="explanation_title">解析：</div>
        <div class="explanation_content">{{currentQuestion.explanation}}</div>
        <div class="answer_result">
          <span v-if="selectedOption === currentQuestion.correctAnswer" class="correct_text">回答正确！</span>
          <span v-else class="wrong_text">回答错误！</span>
        </div>
      </div>
      
      <!-- 按钮区域 -->
      <div class="buttons_area">
        <button class="btn" @click="prevQuestion" :disabled="currentIndex === 0">上一题</button>
        <button 
          class="btn" 
          @click="toggleExplanation" 
          :disabled="selectedOption === null"
        >
          {{showExplanation ? '隐藏解析' : '显示解析'}}
        </button>
        <button class="btn" @click="nextQuestion" :disabled="currentIndex === totalQuestions - 1">下一题</button>
      </div>
    </div>
    
    <div class="completion_modal" v-if="showCompletionModal">
      <div class="modal_content">
        <h3>恭喜完成！</h3>
        <div class="stats">
          <div>正确率：{{accuracy}}%</div>
          <div>完成题目：{{completedCount}}/{{totalQuestions}}</div>
        </div>
        <div class="modal_buttons">
          <button class="btn" @click="restartPractice">重新练习</button>
          <button class="btn" @click="goBackToBank">返回题库</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getBankById } from '../../config/questionBanks';

export default {
  name: 'questionpractice',
  data() {
    return {
      currentBank: null,
      currentIndex: 0,
      selectedOption: null,
      showExplanation: false,
      showCompletionModal: false,
      answeredQuestions: {}, // 记录已回答的题目
      completedCount: 0,
      correctCount: 0
    };
  },
  computed: {
    currentQuestion() {
      if (!this.currentBank || this.currentBank.questions.length === 0) {
        return null;
      }
      return this.currentBank.questions[this.currentIndex];
    },
    totalQuestions() {
      return this.currentBank ? this.currentBank.questions.length : 0;
    },
    accuracy() {
      if (this.completedCount === 0) return 0;
      return Math.round((this.correctCount / this.completedCount) * 100);
    }
  },
  created() {
    const bankId = this.$route.query.bankId;
    if (bankId) {
      this.loadBankData(bankId);
    }
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
  },
  watch: {
    // 监听路由参数变化
    '$route.query.bankId'(newBankId) {
      if (newBankId) {
        this.loadBankData(newBankId);
      }
    }
  },
  methods: {
    // 加载题库数据
    loadBankData(bankId) {
      this.currentBank = getBankById(bankId);
      if (this.currentBank) {
        this.resetPractice();
        this.loadProgress();
      }
    },
    
    // 重置练习状态
    resetPractice() {
      this.currentIndex = 0;
      this.selectedOption = null;
      this.showExplanation = false;
      this.showCompletionModal = false;
      this.answeredQuestions = {};
      this.completedCount = 0;
      this.correctCount = 0;
    },
    
    // 加载进度
    loadProgress() {
      const savedProgress = localStorage.getItem('questionBankProgress');
      if (savedProgress) {
        const progressData = JSON.parse(savedProgress);
        const bankProgress = progressData[this.currentBank.id];
        if (bankProgress) {
          this.completedCount = bankProgress.completed || 0;
          this.correctCount = bankProgress.correct || 0;
        }
      }
    },
    
    // 更新进度
    updateProgress() {
      const savedProgress = localStorage.getItem('questionBankProgress');
      const progressData = savedProgress ? JSON.parse(savedProgress) : {};
      
      progressData[this.currentBank.id] = {
        total: this.totalQuestions,
        completed: this.completedCount,
        correct: this.correctCount
      };
      
      localStorage.setItem('questionBankProgress', JSON.stringify(progressData));
    },
    
    // 返回题库列表
    goBackToBank() {
      this.$router.push('/questionbank');
    },
    
    // 选择答案
    selectOption(optionId) {
      if (this.showExplanation) return; // 显示解析时不允许更改答案
      
      this.selectedOption = optionId;
      
      // 记录已回答的题目
      const questionId = this.currentQuestion.id;
      if (!this.answeredQuestions[questionId]) {
        this.answeredQuestions[questionId] = true;
        this.completedCount++;
        
        // 检查是否正确
        if (optionId === this.currentQuestion.correctAnswer) {
          this.correctCount++;
        }
        
        // 更新进度
        this.updateProgress();
      }
    },
    
    // 切换解析显示
    toggleExplanation() {
      if (this.selectedOption === null) return;
      this.showExplanation = !this.showExplanation;
    },
    
    // 上一题
    prevQuestion() {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.prepareQuestion();
      }
    },
    
    // 下一题
    nextQuestion() {
      if (this.currentIndex < this.totalQuestions - 1) {
        this.currentIndex++;
        this.prepareQuestion();
      } else {
        // 最后一题，显示完成弹窗
        this.showCompletionModal = true;
      }
    },
    
    // 准备题目显示
    prepareQuestion() {
      const questionId = this.currentQuestion.id;
      // 如果之前回答过，恢复之前的答案和解析状态
      if (this.answeredQuestions[questionId]) {
        // 这里可以从存储中恢复具体的答案，简化版本先不实现
        this.showExplanation = true;
      } else {
        this.selectedOption = null;
        this.showExplanation = false;
      }
    },
    
    // 获取选项字母
    getOptionLetter(optionId) {
      const index = this.currentQuestion.options.findIndex(opt => opt.id === optionId);
      return String.fromCharCode(65 + index); // A, B, C, D
    },
    
    // 重新练习
    restartPractice() {
      this.showCompletionModal = false;
      this.resetPractice();
    }
  }
};
</script>

<style lang="less" scoped>
.question_practice_container {
  position: relative;
  width: 100%;
  min-height: 100vh;
  padding: 2rem 1rem;
  box-sizing: border-box;
  
  .back_to_bank {
    position: absolute;
    top: 1rem;
    left: 1rem;
    padding: 0.3rem 0.8rem;
    background-color: rgba(165, 29, 49, 0.8);
    color: white;
    border-radius: 1rem;
    font-size: 0.6rem;
    cursor: pointer;
    z-index: 20;
  }
  
  .bank_title {
    text-align: center;
    font-size: 1.2rem;
    font-weight: bold;
    color: #a51d31;
    margin-bottom: 1rem;
  }
  
  .question_container {
    background-color: white;
    border-radius: 0.5rem;
    padding: 1rem;
    box-shadow: 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1);
  }
  
  .question_number {
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 0.8rem;
  }
  
  .question_content {
    font-size: 1rem;
    color: #333;
    margin-bottom: 1rem;
    line-height: 1.5;
  }
  
  .options_list {
    margin-bottom: 1rem;
    
    .option_item {
      display: flex;
      align-items: center;
      padding: 0.8rem;
      margin-bottom: 0.5rem;
      border: 1px solid #e0e0e0;
      border-radius: 0.3rem;
      cursor: pointer;
      transition: all 0.2s;
      
      &:hover {
        background-color: #f5f5f5;
      }
      
      &.selected {
        border-color: #a51d31;
        background-color: #ffebee;
      }
      
      &.correct {
        border-color: #4caf50;
        background-color: #e8f5e9;
      }
      
      &.wrong {
        border-color: #f44336;
        background-color: #ffebee;
      }
      
      .option_letter {
        width: 1.5rem;
        height: 1.5rem;
        background-color: #e0e0e0;
        color: #333;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 0.8rem;
        font-weight: bold;
      }
      
      &.selected .option_letter {
        background-color: #a51d31;
        color: white;
      }
      
      &.correct .option_letter {
        background-color: #4caf50;
        color: white;
      }
      
      &.wrong .option_letter {
        background-color: #f44336;
        color: white;
      }
      
      .option_text {
        flex: 1;
        font-size: 0.9rem;
      }
    }
  }
  
  .explanation {
    background-color: #f9f9f9;
    border: 1px solid #e0e0e0;
    border-radius: 0.3rem;
    padding: 0.8rem;
    margin-bottom: 1rem;
    
    .explanation_title {
      font-weight: bold;
      color: #333;
      margin-bottom: 0.5rem;
    }
    
    .explanation_content {
      color: #666;
      line-height: 1.5;
      margin-bottom: 0.5rem;
    }
    
    .answer_result {
      font-weight: bold;
      
      .correct_text {
        color: #4caf50;
      }
      
      .wrong_text {
        color: #f44336;
      }
    }
  }
  
  .buttons_area {
    display: flex;
    justify-content: space-between;
    
    .btn {
      flex: 1;
      padding: 0.6rem 0;
      margin: 0 0.3rem;
      background-color: #a51d31;
      color: white;
      border: none;
      border-radius: 0.3rem;
      font-size: 0.9rem;
      cursor: pointer;
      transition: background-color 0.2s;
      
      &:hover:not(:disabled) {
        background-color: #8e192a;
      }
      
      &:disabled {
        background-color: #cccccc;
        cursor: not-allowed;
      }
    }
  }
  
  // 完成弹窗样式
  .completion_modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    
    .modal_content {
      background-color: white;
      border-radius: 0.5rem;
      padding: 2rem;
      text-align: center;
      width: 80%;
      max-width: 300px;
      
      h3 {
        color: #a51d31;
        margin-bottom: 1rem;
      }
      
      .stats {
        margin-bottom: 1.5rem;
        
        div {
          margin-bottom: 0.5rem;
          font-size: 1rem;
          color: #666;
        }
      }
      
      .modal_buttons {
        display: flex;
        justify-content: space-between;
        
        .btn {
          flex: 1;
          margin: 0 0.3rem;
          padding: 0.6rem 0;
          background-color: #a51d31;
          color: white;
          border: none;
          border-radius: 0.3rem;
          cursor: pointer;
        }
      }
    }
  }
}
</style>
