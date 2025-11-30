<template>
  <div class="question_bank_container">
    <!-- 返回首页按钮 -->
    <div class="back_to_start" @click="goToStartPage">返回首页</div>
    
    <div class="title">选择题库</div>
    
    <div class="bank_list">
      <div 
        v-for="bank in banks" 
        :key="bank.id"
        class="bank_item"
        @click="enterBank(bank.id)"
      >
        <div class="bank_name">{{bank.name}}</div>
        <div class="bank_info">
          <span class="question_count">共 {{bank.questions.length}} 题</span>
          <span class="progress">完成进度: {{getProgress(bank.id)}}%</span>
        </div>
        <div class="enter_button">开始刷题</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAllBanks } from '../../config/questionBanks';

export default {
  name: 'questionbank',
  data() {
    return {
      banks: [],
      progressData: {} // 用于存储每个题库的完成进度
    };
  },
  created() {
    this.banks = getAllBanks();
    this.loadProgress();
    document.body.style.backgroundImage = 'url(./static/img/1-1.jpg)';
  },
  methods: {
    // 返回首页
    goToStartPage() {
      this.$router.push('/');
    },
    
    // 进入具体题库
    enterBank(bankId) {
      this.$router.push(`/questionpractice?bankId=${bankId}`);
    },
    
    // 加载完成进度
    loadProgress() {
      // 从localStorage加载进度数据
      const savedProgress = localStorage.getItem('questionBankProgress');
      if (savedProgress) {
        this.progressData = JSON.parse(savedProgress);
      } else {
        // 初始化进度数据
        this.banks.forEach(bank => {
          this.progressData[bank.id] = {
            total: bank.questions.length,
            completed: 0,
            correct: 0
          };
        });
      }
    },
    
    // 获取进度百分比
    getProgress(bankId) {
      const progress = this.progressData[bankId];
      if (!progress || progress.total === 0) return 0;
      return Math.round((progress.completed / progress.total) * 100);
    }
  }
};
</script>

<style lang="less" scoped>
.question_bank_container {
  position: relative;
  width: 100%;
  height: 100vh;
  padding-top: 2rem;
  box-sizing: border-box;
  
  .back_to_start {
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
  
  .title {
    text-align: center;
    font-size: 1.2rem;
    font-weight: bold;
    color: #a51d31;
    margin-bottom: 2rem;
  }
  
  .bank_list {
    width: 80%;
    margin: 0 auto;
    
    .bank_item {
      background-color: white;
      border-radius: 0.5rem;
      padding: 1rem;
      margin-bottom: 1rem;
      box-shadow: 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1);
      cursor: pointer;
      transition: transform 0.2s;
      
      &:hover {
        transform: translateY(-0.1rem);
        box-shadow: 0 0.4rem 0.8rem rgba(0, 0, 0, 0.15);
      }
      
      .bank_name {
        font-size: 1rem;
        font-weight: bold;
        color: #333;
        margin-bottom: 0.5rem;
      }
      
      .bank_info {
        font-size: 0.8rem;
        color: #666;
        margin-bottom: 0.8rem;
        display: flex;
        justify-content: space-between;
      }
      
      .enter_button {
        width: 100%;
        height: 2rem;
        background-color: #a51d31;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 1rem;
        font-size: 0.9rem;
      }
    }
  }
}
</style>
