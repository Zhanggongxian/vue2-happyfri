import Vue from 'vue'
import Vuex from 'vuex'
import mutations from './mutations'
import actions from './action'
import ajax from '../config/ajax'

Vue.use(Vuex)

const state = {
  level: '第一周', //活动周数
  itemNum: 1, // 第几题
  allTime: 0,  //总共用时
  timer: '', //定时器
  currentUser: null, // 当前登录用户
  itemDetail: [{
    "topic_id": 20,
    "active_topic_id": 4,
    "type": "ONE",
    "topic_name": "题目一",
    "active_id": 1,
    "active_title": "欢乐星期五标题",
    "active_topic_phase": "第一周",
    "active_start_time": "1479139200",
    "active_end_time": "1482163200",
    "topic_answer": [{
      "topic_answer_id": 1,
      "topic_id": 20,
      "answer_name": "答案aaaa",
      "is_standard_answer": 0
    }, {
      "topic_answer_id": 2,
      "topic_id": 20,
      "answer_name": "正确答案",
      "is_standard_answer": 0
    }, {
      "topic_answer_id": 3,
      "topic_id": 20,
      "answer_name": "答案cccc",
      "is_standard_answer": 0
    }, {
      "topic_answer_id": 4,
      "topic_id": 20,
      "answer_name": "答案dddd",
      "is_standard_answer": 1
    }]
  }, {
    "topic_id": 21,
    "active_topic_id": 4,
    "type": "MORE",
    "topic_name": "题目二",
    "active_id": 1,
    "active_title": "欢乐星期五标题",
    "active_topic_phase": "第一周",
    "active_start_time": "1479139200",
    "active_end_time": "1482163200",
    "topic_answer": [{
      "topic_answer_id": 5,
      "topic_id": 21,
      "answer_name": "答案aaaa",
      "is_standard_answer": 1
    }, {
      "topic_answer_id": 6,
      "topic_id": 21,
      "answer_name": "答案bbbb",
      "is_standard_answer": 1
    }, {
      "topic_answer_id": 7,
      "topic_id": 21,
      "answer_name": "答案cccc",
      "is_standard_answer": 0
    }, {
      "topic_answer_id": 8,
      "topic_id": 21,
      "answer_name": "答案dddd",
      "is_standard_answer": 0
    }]
  }],
  answerid: [], //用户选择的答案id
  // 新增收藏和错题本相关状态
  favorites: [], // 收藏的题目
  wrongQuestions: [], // 错题本
  autoAddWrong: true // 是否自动收集错题
}

export default new Vuex.Store({
  state,
  mutations,
  actions
})