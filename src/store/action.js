import ajax from '../config/ajax'

// 新增收藏题目action
const addFavorite = ({ commit }, question) => {
  commit('ADD_FAVORITE', question)
}

// 新增移除收藏题目action
const removeFavorite = ({ commit }, questionId) => {
  commit('REMOVE_FAVORITE', questionId)
}

// 新增添加错题action
const addWrongQuestion = ({ commit }, question) => {
  commit('ADD_WRONG_QUESTION', question)
}

// 新增移除错题action
const removeWrongQuestion = ({ commit }, questionId) => {
  commit('REMOVE_WRONG_QUESTION', questionId)
}

// 新增设置自动收集错题action
const setAutoAddWrong = ({ commit }, value) => {
  commit('SET_AUTO_ADD_WRONG', value)
}

export default {
  addNum({ commit, state }, id) {
    //点击下一题，记录答案id，判断是否是最后一题，如果不是则跳转下一题
    commit('REMBER_ANSWER', id);
    if (state.itemNum < state.itemDetail.length) {
      commit('ADD_ITEMNUM', 1);
    }
  },
  //初始化信息
  initializeData({ commit }) {
    commit('INITIALIZE_DATA');
  },
  
  // 导出新增的action函数
  addFavorite,
  removeFavorite,
  addWrongQuestion,
  removeWrongQuestion,
  setAutoAddWrong
}
