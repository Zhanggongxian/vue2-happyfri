<template>
  <div class="start_container">
    <!-- 顶部状态栏 -->
    <div class="status_bar">
      <div class="status_item">
        <span class="status_label">今日做题数</span>
        <span class="status_value">{{todayQuestions}}</span>
      </div>
      <div class="status_item">
        <span class="status_label">今日准确率</span>
        <span class="status_value">{{todayAccuracy}}%</span>
      </div>
      <div class="status_item">
        <span class="status_label">今日排名</span>
        <span class="status_value">{{todayRank}}</span>
      </div>
    </div>

    <!-- 功能选项栏 -->
    <div class="function_bar">
      <div class="function_item" @click="goToQuestions">
        <div class="function_icon questions_icon"></div>
        <span class="function_text">题库刷题</span>
      </div>
      <div class="function_item" @click="goToPractice">
        <div class="function_icon practice_icon"></div>
        <span class="function_text">在线练习</span>
      </div>
      <div class="function_item" @click="goToCollections">
        <div class="function_icon collections_icon"></div>
        <span class="function_text">我的收藏</span>
      </div>
      <div class="function_item" @click="goToRanking">
        <div class="function_icon ranking_icon"></div>
        <span class="function_text">刷题排名</span>
      </div>
      <div class="function_item" @click="goToErrorBook">
        <div class="function_icon errorbook_icon"></div>
        <span class="function_text">错题本</span>
      </div>
    </div>
  </div>
</template>

<script>
import {mapState} from 'vuex';
export default {
  name: 'start',
  computed: mapState([
    'todayQuestions',
    'todayAccuracy',
    'todayRank'
  ]),
  created() {
    document.body.style.backgroundImage = 'url(../../images/1-1.jpg)';
  },
  methods: {
    goToQuestions() {
      // 题库刷题功能
      alert('题库刷题功能即将上线');
    },
    goToPractice() {
      // 在线练习功能，对应当前的开始按钮
      this.$router.push('/item');
    },
    goToCollections() {
      // 我的收藏功能
      alert('我的收藏功能即将上线');
    },
    goToRanking() {
      // 刷题排名功能
      alert('刷题排名功能即将上线');
    },
    goToErrorBook() {
      // 错题本功能
      this.$router.push('/score');
    }
  }
}
</script>

<style lang="less">
.start_container {
  padding: 1.5rem 0.5rem 0;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.status_bar {
  background-color: #fff;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  box-shadow: 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-around;
}

.status_item {
  text-align: center;
}

.status_label {
  display: block;
  font-size: 0.6rem;
  color: #666;
  margin-bottom: 0.3rem;
}

.status_value {
  display: block;
  font-size: 1rem;
  font-weight: bold;
  color: #a51d31;
}

.function_bar {
  background-color: #fff;
  border-radius: 0.5rem;
  padding: 1rem;
  box-shadow: 0 0.2rem 0.5rem rgba(0, 0, 0, 0.1);
}

.function_item {
  display: inline-block;
  width: 30%;
  text-align: center;
  margin-bottom: 1rem;
  margin-right: 5%;
  cursor: pointer;
}

.function_item:nth-child(3n) {
  margin-right: 0;
}

.function_icon {
  width: 3rem;
  height: 3rem;
  margin: 0 auto 0.5rem;
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
}

.questions_icon {
  background-image: url(../../images/4-1.jpg);
}

.practice_icon {
  background-image: url(../../images/1-3.png);
}

.collections_icon {
  background-image: url(../../images/4-2.png);
}

.ranking_icon {
  background-image: url(../../images/4-3.png);
}

.errorbook_icon {
  background-image: url(../../images/4-4.png);
}

.function_text {
  display: block;
  font-size: 0.7rem;
  color: #333;
}
</style>