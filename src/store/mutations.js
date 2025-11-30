const ADD_ITEMNUM = 'ADD_ITEMNUM'
const REMBER_ANSWER = 'REMBER_ANSWER'
const REMBER_TIME = 'REMBER_TIME'
const INITIALIZE_DATA = 'INITIALIZE_DATA'
const UPDATE_USER_DATA = 'UPDATE_USER_DATA'
const SET_USER_INFO = 'SET_USER_INFO'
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
	更新用户学习数据
	 */
	[UPDATE_USER_DATA](state, { questions, accuracy, rank }) {
		state.todayQuestions = questions;
		state.todayAccuracy = accuracy;
		state.todayRank = rank;
		
		// 保存到localStorage
		localStorage.setItem('userStudyData', JSON.stringify({
			todayQuestions: state.todayQuestions,
			todayAccuracy: state.todayAccuracy,
			todayRank: state.todayRank
		}));
	},
	
	/*
	设置用户信息
	 */
	[SET_USER_INFO](state, userInfo) {
		state.currentUser = userInfo;
	}
}