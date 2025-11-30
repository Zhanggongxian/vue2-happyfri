const ADD_ITEMNUM = 'ADD_ITEMNUM'
const REMBER_ANSWER = 'REMBER_ANSWER'
const REMBER_TIME = 'REMBER_TIME'
const INITIALIZE_DATA = 'INITIALIZE_DATA'
const SET_CURRENT_USER = 'SET_CURRENT_USER'
// 新增收藏和错题本相关的mutation类型
const ADD_FAVORITE = 'ADD_FAVORITE'
const REMOVE_FAVORITE = 'REMOVE_FAVORITE'
const ADD_WRONG_QUESTION = 'ADD_WRONG_QUESTION'
const REMOVE_WRONG_QUESTION = 'REMOVE_WRONG_QUESTION'
const SET_AUTO_ADD_WRONG = 'SET_AUTO_ADD_WRONG'

// 从localStorage加载数据
const loadFromLocalStorage = (key, defaultValue = []) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error)
    return defaultValue
  }
}

// 保存数据到localStorage
const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error)
  }
}

export default {
  //点击进入下一题
  [ADD_ITEMNUM](state, num) {
    state.itemNum += num;
  },
  //记录答案
  [REMBER_ANSWER](state, id) {
    state.answerid.push(id);
  },
  /*
  记录做题时间
   */
  [REMBER_TIME](state) {
    state.timer = setInterval(() => {
      state.allTime++;
    }, 1000)
  },
  /*
  初始化信息，
   */
  [INITIALIZE_DATA](state) {
    state.itemNum = 1;
    state.allTime = 0;
    state.answerid = [];
  },
  /*
  设置当前登录用户
   */
  [SET_CURRENT_USER](state, user) {
    state.currentUser = user;
    // 当用户登录时，从localStorage加载用户的收藏和错题本数据
    if (user) {
      state.favorites = loadFromLocalStorage(`favorites_${user.username}`)
      state.wrongQuestions = loadFromLocalStorage(`wrongQuestions_${user.username}`)
      const autoAddWrong = loadFromLocalStorage(`autoAddWrong_${user.username}`, true)
      state.autoAddWrong = autoAddWrong
    } else {
      // 用户退出登录时，清空相关数据
      state.favorites = []
      state.wrongQuestions = []
      state.autoAddWrong = true
    }
  },
  
  // 新增收藏题目
  [ADD_FAVORITE](state, question) {
    // 检查题目是否已在收藏夹中
    const isAlreadyFavorite = state.favorites.some(fav => fav.id === question.id)
    if (!isAlreadyFavorite) {
      state.favorites.push(question)
      // 保存到localStorage
      if (state.currentUser) {
        saveToLocalStorage(`favorites_${state.currentUser.username}`, state.favorites)
      }
    }
  },
  
  // 移除收藏题目
  [REMOVE_FAVORITE](state, questionId) {
    state.favorites = state.favorites.filter(fav => fav.id !== questionId)
    // 保存到localStorage
    if (state.currentUser) {
      saveToLocalStorage(`favorites_${state.currentUser.username}`, state.favorites)
    }
  },
  
  // 新增错题
  [ADD_WRONG_QUESTION](state, question) {
    // 检查题目是否已在错题本中
    const isAlreadyWrong = state.wrongQuestions.some(wq => wq.id === question.id)
    if (!isAlreadyWrong) {
      state.wrongQuestions.push(question)
      // 保存到localStorage
      if (state.currentUser) {
        saveToLocalStorage(`wrongQuestions_${state.currentUser.username}`, state.wrongQuestions)
      }
    }
  },
  
  // 移除错题
  [REMOVE_WRONG_QUESTION](state, questionId) {
    state.wrongQuestions = state.wrongQuestions.filter(wq => wq.id !== questionId)
    // 保存到localStorage
    if (state.currentUser) {
      saveToLocalStorage(`wrongQuestions_${state.currentUser.username}`, state.wrongQuestions)
    }
  },
  
  // 设置是否自动收集错题
  [SET_AUTO_ADD_WRONG](state, value) {
    state.autoAddWrong = value
    // 保存到localStorage
    if (state.currentUser) {
      saveToLocalStorage(`autoAddWrong_${state.currentUser.username}`, value)
    }
  }
}
